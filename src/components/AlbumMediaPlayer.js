import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Music, Volume2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const AlbumMediaPlayer = () => {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Your actual 14 music videos that can also serve as album tracks
  const tracks = [
    {
      id: 1,
      title: "Binary Ballad",
      album: "Movies, Lies, and War",
      description: "Love song in machine language",
      embedUrl: "https://www.youtube.com/embed/Yq0oQYQhIf4?si=gme_D1VGdERD9RPZ&fs=1&modestbranding=1&rel=0",
      duration: "3:42"
    },
    {
      id: 2,
      title: "Code & Melody #1",
      album: "Fractured Horizons", 
      description: "First in the coding music series",
      embedUrl: "https://www.youtube.com/embed/tYfNWMa8MU0?si=nMJw673xh7HsIIDD&fs=1&modestbranding=1&rel=0",
      duration: "4:15"
    },
    {
      id: 3,
      title: "Digital Dreams",
      album: "Fractured Horizons",
      description: "Electronic rock fusion",
      embedUrl: "https://www.youtube.com/embed/r-0mfF3UUoQ?si=HBRBimOet4WNt3b1&fs=1&modestbranding=1&rel=0",
      duration: "3:58"
    },
    {
      id: 4,
      title: "Syntax Error",
      album: "BROKEN",
      description: "When bugs become beats",
      embedUrl: "https://www.youtube.com/embed/4w_WfXl_pbE?si=gNnF18rYKn4W6Eti&fs=1&modestbranding=1&rel=0",
      duration: "3:21"
    },
    {
      id: 5,
      title: "Stack Overflow",
      album: "BROKEN",
      description: "When emotions exceed memory",
      embedUrl: "https://www.youtube.com/embed/6uOrPmM0gBg?si=JE9vjqClRwIulFTw&fs=1&modestbranding=1&rel=0",
      duration: "4:03"
    },
    {
      id: 6,
      title: "404 Not Found",
      album: "BROKEN",
      description: "Lost in the digital void",
      embedUrl: "https://www.youtube.com/embed/9R3sYBrbsRY?si=hDO8HJb4BlZgG57i&fs=1&modestbranding=1&rel=0",
      duration: "3:47"
    },
    {
      id: 7,
      title: "Git Commit",
      album: "Hello, World!",
      description: "Pushing changes to the heart",
      embedUrl: "https://www.youtube.com/embed/c7kxOS2wh9Q?si=eDU8zQxS3IlX5CPH&fs=1&modestbranding=1&rel=0",
      duration: "3:35"
    },
    {
      id: 8,
      title: "Infinite Loop",
      album: "Hello, World!",
      description: "Forever trapped in rhythm",
      embedUrl: "https://www.youtube.com/embed/VqVkf0COL1w?si=EIi9QQunesiBIVTr&fs=1&modestbranding=1&rel=0",
      duration: "4:28"
    },
    {
      id: 9,
      title: "Debugging Life",
      album: "Hello, World!",
      description: "Finding the source of pain",
      embedUrl: "https://www.youtube.com/embed/00-_LcpNSWM?si=jnuFa9QdNl8lGhoR&fs=1&modestbranding=1&rel=0",
      duration: "3:52"
    },
    {
      id: 10,
      title: "API Response",
      album: "Movies, Lies, and War",
      description: "When the server finally answers",
      embedUrl: "https://www.youtube.com/embed/nGgCw4msDG8?si=VXZ5PUdbdzTwUOkZ&fs=1&modestbranding=1&rel=0",
      duration: "3:18"
    },
    {
      id: 11,
      title: "Database Dreams",
      album: "Fractured Horizons",
      description: "Relational feelings",
      embedUrl: "https://www.youtube.com/embed/szuMdzyHrWk?si=9ochk6lNl7FzIGsP&fs=1&modestbranding=1&rel=0",
      duration: "4:07"
    },
    {
      id: 12,
      title: "Terminal Tears",
      album: "BROKEN",
      description: "Command line confessions",
      embedUrl: "https://www.youtube.com/embed/4mbQvgkJ53s?si=vhyYq3j_-T72forI&fs=1&modestbranding=1&rel=0",
      duration: "3:43"
    },
    {
      id: 13,
      title: "Version Control",
      album: "Hello, World!",
      description: "Managing life's branches",
      embedUrl: "https://www.youtube.com/embed/VX8orrpoGVc?si=KvadmNTJArjaeRAX&fs=1&modestbranding=1&rel=0",
      duration: "3:29"
    },
    {
      id: 14,
      title: "Production Ready",
      album: "Movies, Lies, and War",
      description: "Finally shipping the dream",
      embedUrl: "https://www.youtube.com/embed/PTG5f5pc_tY?si=JEvE03M6eemdsaRj&fs=1&modestbranding=1&rel=0",
      duration: "4:11"
    }
  ];

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const currentTrackData = tracks[currentTrack];

  return (
    <div className="space-y-6">
      {/* Main Media Player */}
      <Card className="album-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl text-blue-400">
                {currentTrackData.title}
              </CardTitle>
              <CardDescription className="text-gray-300 mt-1">
                From "{currentTrackData.album}" • {currentTrackData.duration}
              </CardDescription>
            </div>
            <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
              Now Playing
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {/* Video/Audio Player */}
          <div className="aspect-video mb-6">
            <iframe
              src={currentTrackData.embedUrl}
              title={currentTrackData.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full rounded-lg"
            ></iframe>
          </div>

          {/* Media Controls */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTrack}
              className="tech-button"
              data-testid="prev-track-btn"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsPlaying(!isPlaying)}
              className="tech-button w-12 h-12"
              data-testid="play-pause-track-btn"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextTrack}
              className="tech-button"
              data-testid="next-track-btn"
            >
              <SkipForward className="w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="tech-button ml-4"
              data-testid="volume-btn"
            >
              <Volume2 className="w-5 h-5" />
            </Button>
          </div>

          <div className="text-center text-gray-400">
            Track {currentTrack + 1} of {tracks.length} • {currentTrackData.description}
          </div>
        </CardContent>
      </Card>

      {/* Track List */}
      <Card className="tech-border">
        <CardHeader>
          <CardTitle className="text-xl text-red-400 flex items-center">
            <Music className="w-5 h-5 mr-2" />
            All Tracks
          </CardTitle>
          <CardDescription>Complete discography from all albums</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 max-h-80 overflow-y-auto">
            {tracks.map((track, index) => (
              <div
                key={track.id}
                onClick={() => setCurrentTrack(index)}
                className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all duration-300 ${
                  index === currentTrack
                    ? 'bg-blue-500/20 border border-blue-500/50'
                    : 'bg-slate-800/30 hover:bg-slate-700/50 border border-transparent'
                }`}
                data-testid={`track-${index}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-blue-500/20 rounded flex items-center justify-center text-blue-400 text-sm font-mono">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div>
                    <h4 className="font-medium text-white">{track.title}</h4>
                    <p className="text-sm text-gray-400">{track.album}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-400 font-mono">
                  {track.duration}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlbumMediaPlayer;