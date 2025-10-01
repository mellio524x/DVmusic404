import React from 'react';

const FlowingCode = () => {
  const codeSnippets = [
    'function createMusic() {',
    '  const sound = new Audio();',
    '  return sound.play();',
    '}',
    'git commit -m "🎸 new track"',
    'npm install beats --save',
    'const melody = [C, D, E, F];',
    'if (inspiration > 0) {',
    '  writeCode();',
    '  composeSong();',
    '}',
    'async function loadTrack() {',
    '  await fetch("/api/music");',
    '}',
    'console.log("🔥 DEV 404 🔥");',
    '// TODO: Add more cowbell 🎵',
    'export default Song;',
    'import { rhythm } from "beats";',
    'const bpm = 120;',
    'while (coding) {',
    '  playMusic();',
    '}',
    'try { sing(); }',
    'catch (e) { hum(); }',
    'let music = true;',
    'for (let i = 0; i < ∞; i++) {',
    '  createArt();',
    '}',
    'const dev = "musician";',
    '404: Silence not found 🚫',
    'sudo rm -rf silence',
    'git push origin main',
    'docker run music-app',
    'React.useEffect(() => {',
    'useState(♪♫♪♪);',
    'npm start --music',
    '// Bug or feature? 🤔',
    'git merge harmony',
    'localhost:3000/music',
    'api.spotify.play()',
    'const artist = new Dev();',
    'array.map(note => play)',
    '{ "status": "🎵 jamming" }',
    'while(true) rock();',
    'import Sound from "soul";',
    'DEBUG: beats per minute',
    'COMPILE: melody.exe',
    'ERROR: too much awesome',
    'SUCCESS: track uploaded',
    'LOADING: next symphony...',
    'class RockStar extends Dev',
    'fetch("/api/inspiration")',
    'const vibes = getGoodVibes();',
    'if (mood === "creative") {'
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Enhanced Horizontal Flowing Code Lines */}
      {Array.from({ length: 15 }, (_, i) => (
        <div
          key={`flow-${i}`}
          className="absolute whitespace-nowrap text-base font-mono select-none"
          style={{
            top: `${Math.random() * 100}%`,
            left: '-200%',
            animation: `flowCode ${15 + Math.random() * 20}s linear infinite`,
            animationDelay: `${Math.random() * 10}s`,
            transform: `rotate(${Math.random() * 10 - 5}deg)`,
            color: `hsl(${Math.random() * 360}, 70%, 60%)`,
            fontSize: `${0.8 + Math.random() * 0.4}rem`,
          }}
        >
          {codeSnippets[Math.floor(Math.random() * codeSnippets.length)]}
        </div>
      ))}
      
      {/* Enhanced Floating Code Blocks */}
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={`float-${i}`}
          className="absolute text-base font-mono select-none font-semibold"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `floatCode ${20 + Math.random() * 15}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 15}s`,
            color: `hsl(${Math.random() * 360}, 80%, 65%)`,
            fontSize: `${0.7 + Math.random() * 0.5}rem`,
          }}
        >
          {codeSnippets[Math.floor(Math.random() * codeSnippets.length)]}
        </div>
      ))}

      {/* Enhanced Binary Rain Effect */}
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={`binary-${i}`}
          className="absolute text-sm font-mono select-none leading-tight font-bold"
          style={{
            top: '-15%',
            left: `${Math.random() * 100}%`,
            animation: `binaryRain ${8 + Math.random() * 6}s linear infinite`,
            animationDelay: `${Math.random() * 8}s`,
            writingMode: 'vertical-rl',
            color: `hsl(${120 + Math.random() * 60}, 80%, 70%)`,
            fontSize: `${0.6 + Math.random() * 0.3}rem`,
          }}
        >
          {Array.from({ length: 40 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
        </div>
      ))}

      {/* Enhanced Diagonal Code Lines */}
      {Array.from({ length: 10 }, (_, i) => (
        <div
          key={`diagonal-${i}`}
          className="absolute whitespace-nowrap text-sm font-mono select-none font-medium"
          style={{
            top: `${Math.random() * 100}%`,
            left: '-100%',
            animation: `diagonalFlow ${25 + Math.random() * 10}s linear infinite`,
            animationDelay: `${Math.random() * 8}s`,
            transform: `rotate(${20 + Math.random() * 25}deg)`,
            color: `hsl(${Math.random() * 360}, 60%, 55%)`,
          }}
        >
          {codeSnippets.slice(0, 4).map(line => line).join(' • ')}
        </div>
      ))}

      {/* Enhanced Pulsing Code Words */}
      {Array.from({ length: 25 }, (_, i) => (
        <div
          key={`pulse-${i}`}
          className="absolute text-lg font-mono select-none font-black"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `pulseCode ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 6}s`,
            color: `hsl(${Math.random() * 360}, 90%, 70%)`,
            fontSize: `${0.8 + Math.random() * 0.8}rem`,
          }}
        >
          {['DEV', '404', 'MUSIC', 'CODE', 'ROCK', 'BEAT', 'FUNC', 'LOOP', 'BASS', 'DROP', 'SYNC', 'LIVE'][Math.floor(Math.random() * 12)]}
        </div>
      ))}

      {/* Matrix-style Vertical Streams */}
      {Array.from({ length: 8 }, (_, i) => (
        <div
          key={`matrix-${i}`}
          className="absolute text-xs font-mono select-none leading-tight"
          style={{
            top: '-20%',
            left: `${10 + i * 12}%`,
            animation: `binaryRain ${12 + Math.random() * 8}s linear infinite`,
            animationDelay: `${Math.random() * 10}s`,
            writingMode: 'vertical-rl',
            color: `rgba(${50 + Math.random() * 100}, ${200 + Math.random() * 55}, ${100 + Math.random() * 100}, 0.7)`,
            textShadow: `0 0 10px currentColor`,
          }}
        >
          {codeSnippets[Math.floor(Math.random() * codeSnippets.length)]}
        </div>
      ))}

      {/* Explosive Code Bursts */}
      {Array.from({ length: 6 }, (_, i) => (
        <div
          key={`burst-${i}`}
          className="absolute text-2xl font-mono select-none font-extrabold"
          style={{
            top: `${20 + Math.random() * 60}%`,
            left: `${20 + Math.random() * 60}%`,
            animation: `pulseCode ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 4}s`,
            color: `hsl(${Math.random() * 360}, 100%, 75%)`,
            textShadow: `0 0 20px currentColor, 0 0 40px currentColor`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        >
          {'🎵🔥💻🎸⚡🚀'[Math.floor(Math.random() * 6)]}
        </div>
      ))}
    </div>
  );
};

export default FlowingCode;