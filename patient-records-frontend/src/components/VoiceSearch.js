import React, { useState, useEffect, useRef } from 'react';
import './VoiceSearch.css';

const VoiceSearch = ({ onSearch, onVoiceInput, placeholder = "Search patients..." }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [error, setError] = useState('');

  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  useEffect(() => {
    // Check if browser supports Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      synthRef.current = window.speechSynthesis;

      const recognition = recognitionRef.current;

      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setError('');
      };

      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcript = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }

        setTranscript(finalTranscript || interimTranscript);

        if (finalTranscript) {
          setSearchQuery(finalTranscript);
          onSearch(finalTranscript);
        }
      };

      recognition.onerror = (event) => {
        setError(`Speech recognition error: ${event.error}`);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      setIsSupported(false);
      setError('Speech recognition is not supported in this browser');
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onSearch]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript('');
      setError('');
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  };

  const speakText = (text) => {
    if (synthRef.current && text) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.8;
      synthRef.current.speak(utterance);
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleTextSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setTranscript('');
    onSearch('');
  };

  return (
    <div className="voice-search-container">
      <div className="search-input-wrapper">
        <div className="search-input-container">
          <input
            type="text"
            value={searchQuery}
            onChange={handleTextSearch}
            placeholder={placeholder}
            className="search-input"
          />
          <div className="search-actions">
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="clear-button"
                title="Clear search"
              >
                ✕
              </button>
            )}

            {isSupported && (
              <button
                onClick={handleVoiceInput}
                className={`voice-button ${isListening ? 'listening' : ''}`}
                title={isListening ? 'Stop voice input' : 'Start voice input'}
              >
                {isListening ? (
                  <div className="voice-animation">
                    <div className="wave"></div>
                    <div className="wave"></div>
                    <div className="wave"></div>
                  </div>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
                      fill="currentColor"
                    />
                    <path
                      d="M19 10v2a7 7 0 0 1-14 0v-2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="12"
                      y1="19"
                      x2="12"
                      y2="23"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="8"
                      y1="23"
                      x2="16"
                      y2="23"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>

        {transcript && (
          <div className="transcript">
            <span className="transcript-label">Voice Input:</span>
            <span className="transcript-text">"{transcript}"</span>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {!isSupported && (
        <div className="warning-message">
          Voice search is not supported in this browser. Please use a modern browser like Chrome, Firefox, or Safari.
        </div>
      )}

      <div className="voice-features">
        <div className="feature-item">
          <span className="feature-icon">🎤</span>
          <div className="feature-info">
            <div className="feature-title">Voice Search</div>
            <div className="feature-description">Search patients by speaking</div>
          </div>
        </div>

        <div className="feature-item">
          <span className="feature-icon">📝</span>
          <div className="feature-info">
            <div className="feature-title">Voice Data Entry</div>
            <div className="feature-description">Dictate patient information</div>
          </div>
        </div>

        <div className="feature-item">
          <span className="feature-icon">🔊</span>
          <div className="feature-info">
            <div className="feature-title">Text-to-Speech</div>
            <div className="feature-description">Listen to patient records</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceSearch;
