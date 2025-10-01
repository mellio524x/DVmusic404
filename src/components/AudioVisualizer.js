import React, { useState, useEffect } from 'react';

const AudioVisualizer = ({ isPlaying = false }) => {
  const [heights, setHeights] = useState(Array(12).fill(20));

  useEffect(() => {
    let interval;
    
    if (isPlaying) {
      interval = setInterval(() => {
        setHeights(prev => prev.map(() => Math.random() * 60 + 20));
      }, 100);
    } else {
      setHeights(Array(12).fill(20));
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying]);

  return (
    <div className="audio-visualizer">
      {heights.map((height, index) => (
        <div
          key={index}
          className="audio-bar"
          style={{ 
            height: `${height}px`,
            background: `linear-gradient(180deg, 
              rgb(239, 68, 68) 0%, 
              rgb(59, 130, 246) 100%)`
          }}
        />
      ))}
    </div>
  );
};

export default AudioVisualizer;