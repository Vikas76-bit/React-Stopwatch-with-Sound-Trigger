import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [targetTime, setTargetTime] = useState(10);
  const [hasTriggered, setHasTriggered] = useState(false);
  const audioContextRef = useRef(null);
  const containerRef = useRef(null);

  // useEffect to manage the timer interval
  useEffect(() => {
    let interval = null;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prevSeconds) => prevSeconds + 1);
      }, 1000);
    } else {
      if (interval) {
        clearInterval(interval);
      }
    }

    // Cleanup function
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRunning]);

  // useEffect to trigger sound when target time is reached
  useEffect(() => {
    if (seconds === targetTime && isRunning && !hasTriggered) {
      playSound();
      setHasTriggered(true);
      
      // Add visual feedback
      if (containerRef.current) {
        containerRef.current.classList.add('sound-triggered');
        setTimeout(() => {
          containerRef.current?.classList.remove('sound-triggered');
        }, 600);
      }
    }
  }, [seconds, targetTime, isRunning, hasTriggered]);

  // Function to play sound using Web Audio API
  const playSound = () => {
    try {
      // Create audio context if it doesn't exist
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      }

      const audioContext = audioContextRef.current;
      
      // Create oscillator for beep sound
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Configure the sound - pleasant notification beep
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime); // A5 note
      oscillator.type = 'sine';

      // Envelope for smooth sound
      gainNode.gain.setValueAtTime(0, audioContext.currentTime);
      gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);

      // Add a second beep for emphasis
      setTimeout(() => {
        const oscillator2 = audioContext.createOscillator();
        const gainNode2 = audioContext.createGain();

        oscillator2.connect(gainNode2);
        gainNode2.connect(audioContext.destination);

        oscillator2.frequency.setValueAtTime(1000, audioContext.currentTime);
        oscillator2.type = 'sine';

        gainNode2.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode2.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + 0.01);
        gainNode2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        oscillator2.start(audioContext.currentTime);
        oscillator2.stop(audioContext.currentTime + 0.5);
      }, 200);

    } catch (error) {
      console.error('Error playing sound:', error);
      // Fallback: try using console.log as a dummy sound indicator
      console.log('🔔 BEEP! Target time reached!');
    }
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setHasTriggered(false);
  };

  const handleTargetTimeChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      setTargetTime(value);
      setHasTriggered(false);
    }
  };

  // Format seconds for display
  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="stopwatch-container" ref={containerRef}>
      <div className="stopwatch-header">
        <h1 className="stopwatch-title">Stopwatch</h1>
        <p className="stopwatch-subtitle">React Timer with Sound Trigger</p>
      </div>

      <div className="timer-display">
        <div className="timer-value">{formatTime(seconds)}</div>
        <div className="timer-label">Elapsed Time</div>
      </div>

      <div className="controls-section">
        <button 
          className="btn btn-start" 
          onClick={handleStart}
          disabled={isRunning}
        >
          ▶ Start
        </button>
        <button 
          className="btn btn-stop" 
          onClick={handleStop}
          disabled={!isRunning}
        >
          ⏸ Stop
        </button>
        <button 
          className="btn btn-reset" 
          onClick={handleReset}
        >
          ↻ Reset
        </button>
      </div>

      <div className="custom-time-section">
        <div className="section-title">Sound Alert Settings</div>
        <div className="input-group">
          <div className="input-wrapper">
            <label className="input-label" htmlFor="target-time">
              Trigger at (seconds)
            </label>
            <input
              id="target-time"
              type="number"
              className="time-input"
              value={targetTime}
              onChange={handleTargetTimeChange}
              min="1"
              placeholder="Enter seconds"
              disabled={isRunning}
            />
          </div>
        </div>
        <div style={{ 
          marginTop: '1rem', 
          fontSize: '0.75rem', 
          color: 'var(--text-muted)',
          textAlign: 'center'
        }}>
          {hasTriggered && seconds >= targetTime 
            ? `🔔 Alert triggered at ${targetTime}s!` 
            : `Sound will play at ${targetTime} seconds`}
        </div>
      </div>

      <div className="status-indicator">
        <div className={`status-dot ${isRunning ? 'running' : ''}`}></div>
        <div className="status-text">
          {isRunning ? 'Running' : 'Stopped'}
        </div>
      </div>

      <div style={{
        marginTop: '2rem',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        fontWeight: 500
      }}>
        Developed by Vikas Babu
      </div>
    </div>
  );
}

export default App;
