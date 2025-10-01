import React, { useState, useEffect } from 'react';

const TerminalBoot = ({ onComplete }) => {
  const [currentLine, setCurrentLine] = useState(0);
  const [showProgress, setShowProgress] = useState(false);
  const [bootComplete, setBootComplete] = useState(false);

  const bootLines = [
    'DEV 404 Music System v2.0.1',
    'Initializing audio modules...',
    'Loading track database...',
    'Connecting to music streams...',
    'Boot sequence complete.',
  ];

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentLine(1), 500);
    const timer2 = setTimeout(() => setCurrentLine(2), 1000);
    const timer3 = setTimeout(() => setCurrentLine(3), 1500);
    const timer4 = setTimeout(() => setCurrentLine(4), 2000);
    const timer5 = setTimeout(() => setShowProgress(true), 2500);
    const timer6 = setTimeout(() => setBootComplete(true), 4500);
    const timer7 = setTimeout(() => onComplete(), 5000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
      clearTimeout(timer7);
    };
  }, [onComplete]);

  return (
    <div className="terminal-boot">
      <div className="text-center">
        <div className="mb-8">
          <div className="text-4xl font-bold mb-4 text-blue-400">
            {'>'} DEV_404.exe
          </div>
        </div>
        
        <div className="text-left space-y-2 mb-8">
          {bootLines.slice(0, currentLine + 1).map((line, index) => (
            <div
              key={index}
              className={`terminal-text ${index > 0 ? `delay-${index}` : ''}`}
            >
              {'>'} {line}
            </div>
          ))}
        </div>

        {showProgress && (
          <div className="flex flex-col items-center">
            <div className="boot-progress">
              <div className="boot-progress-bar"></div>
            </div>
            {bootComplete && (
              <div className="loading-complete">
                System ready. Welcome to DEV 404.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TerminalBoot;