import React, { useState, useEffect } from 'react';
import { Mic, MicOff, AlertCircle } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  placeholder?: string;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript, placeholder = 'Tap mic to speak...' }) => {
  const [isListening, setIsListening] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    // Check compatibility
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError('Not supported');
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.interimResults = false;
    rec.lang = 'en-US';

    rec.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    rec.onerror = (e: any) => {
      console.error('Speech recognition error', e);
      setError('Error parsing speech');
      setIsListening(false);
    };

    rec.onend = () => {
      setIsListening(false);
    };

    rec.onresult = (e: any) => {
      const resultText = e.results[0][0].transcript;
      if (resultText) {
        onTranscript(resultText);
      }
    };

    setRecognition(rec);
  }, [onTranscript]);

  const toggleListening = () => {
    if (error === 'Not supported') {
      alert('Speech recognition is not supported in this browser. Please try Chrome, Edge, or Safari.');
      return;
    }

    if (!recognition) return;

    if (isListening) {
      recognition.stop();
    } else {
      try {
        recognition.start();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', position: 'relative' }}>
      <button
        type="button"
        onClick={toggleListening}
        style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          border: '1px solid var(--glass-border)',
          background: isListening 
            ? 'rgba(239, 68, 68, 0.2)' 
            : 'rgba(255, 255, 255, 0.05)',
          color: isListening ? 'var(--accent-red)' : 'var(--text-secondary)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all var(--transition-fast)',
          position: 'relative',
          animation: isListening ? 'pulseRed 1.5s infinite ease-in-out' : 'none',
        }}
        title={isListening ? 'Listening... click to stop' : 'Click to voice input'}
      >
        {isListening ? <MicOff size={16} /> : <Mic size={16} />}
      </button>

      {isListening && (
        <span 
          style={{ 
            fontSize: '0.8rem', 
            color: 'var(--accent-red)', 
            fontWeight: 500, 
            animation: 'pulseText 1.5s infinite',
            whiteSpace: 'nowrap'
          }}
        >
          {placeholder}
        </span>
      )}

      {error && error !== 'Not supported' && (
        <span 
          style={{ 
            fontSize: '0.75rem', 
            color: 'var(--accent-red)', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '4px' 
          }}
          title={error}
        >
          <AlertCircle size={12} />
        </span>
      )}

      <style>{`
        @keyframes pulseRed {
          0%, 100% {
            box-shadow: 0 0 0 0px rgba(239, 68, 68, 0.4);
            border-color: rgba(239, 68, 68, 0.6);
          }
          50% {
            box-shadow: 0 0 0 8px rgba(239, 68, 68, 0);
            border-color: rgba(239, 68, 68, 1);
          }
        }
        @keyframes pulseText {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};
