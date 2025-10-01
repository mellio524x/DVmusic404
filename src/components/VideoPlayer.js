import React, { useState, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';

const VideoPlayer = () => {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Your actual 14 music videos
  const videos = [
    {
      id: 1,
      title: "The Marionette's Waltz",
      description: "Time to wake up",
      embedUrl: "https://www.youtube.com/embed/Yq0oQYQhIf4?si=gme_D1VGdERD9RPZ&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 2,
      title: "Cracks in the Pavement",
      description: "The wires are showing",
      embedUrl: "https://www.youtube.com/embed/tYfNWMa8MU0?si=nMJw673xh7HsIIDD&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 3,
      title: "Crimson Tide",
      description: "They are in control",
      embedUrl: "https://www.youtube.com/embed/r-0mfF3UUoQ?si=HBRBimOet4WNt3b1&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 4,
      title: "Us vs. them",
      description: "two sides to the same coin",
      embedUrl: "https://www.youtube.com/embed/4w_WfXl_pbE?si=gNnF18rYKn4W6Eti&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 5,
      title: "Pull the plug",
      description: "shut the system down",
      embedUrl: "https://www.youtube.com/embed/6uOrPmM0gBg?si=JE9vjqClRwIulFTw&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 6,
      title: "Don't blink",
      description: "Don't Blink",
      embedUrl: "https://www.youtube.com/embed/9R3sYBrbsRY?si=hDO8HJb4BlZgG57i&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 7,
      title: "Party Through Time",
      description: "part with all the greats of time",
      embedUrl: "https://www.youtube.com/embed/c7kxOS2wh9Q?si=eDU8zQxS3IlX5CPH&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 8,
      title: "Race against time",
      description: "time is coming",
      embedUrl: "https://www.youtube.com/embed/VqVkf0COL1w?si=EIi9QQunesiBIVTr&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 9,
      title: "Hello World",
      description: "Hello World.....Can you hear me?",
      embedUrl: "https://www.youtube.com/embed/00-_LcpNSWM?si=jnuFa9QdNl8lGhoR&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 10,
      title: "28:06:42:12",
      description: "times coming to an end",
      embedUrl: "https://www.youtube.com/embed/nGgCw4msDG8?si=VXZ5PUdbdzTwUOkZ&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 11,
      title: "Hairloom of Fire",
      description: "Don't look back",
      embedUrl: "https://www.youtube.com/embed/szuMdzyHrWk?si=9ochk6lNl7FzIGsP&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 12,
      title: "Lucid Lies",
      description: "when lies, truth and dreams combine",
      embedUrl: "https://www.youtube.com/embed/4mbQvgkJ53s?si=vhyYq3j_-T72forI&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 13,
      title: "Breadcrumbs in the static",
      description: "Looking for the Breadcrumbs",
      embedUrl: "https://www.youtube.com/embed/VX8orrpoGVc?si=KvadmNTJArjaeRAX&fs=1&modestbranding=1&rel=0"
    },
    {
      id: 14,
      title: "Don't let me close my eyes",
      description: "when falling asleep can be a nightmare",
      embedUrl: "https://www.youtube.com/embed/PTG5f5pc_tY?si=JEvE03M6eemdsaRj&fs=1&modestbranding=1&rel=0"
    }
  ];

  const nextVideo = useCallback(() => {
    try {
      setCurrentVideo((prev) => {
        const nextIndex = (prev + 1) % videos.length;
        return nextIndex;
      });
    } catch (error) {
      console.error('Error in nextVideo:', error);
    }
  }, [videos.length]);

  const prevVideo = useCallback(() => {
    try {
      setCurrentVideo((prev) => {
        const prevIndex = (prev - 1 + videos.length) % videos.length;
        return prevIndex;
      });
    } catch (error) {
      console.error('Error in prevVideo:', error);
    }
  }, [videos.length]);

  const selectVideo = useCallback((index) => {
    try {
      if (index >= 0 && index < videos.length && typeof index === 'number') {
        setCurrentVideo(index);
      }
    } catch (error) {
      console.error('Error in selectVideo:', error);
    }
  }, [videos.length]);

  const togglePlayPause = useCallback(() => {
    try {
      setIsPlaying(prev => !prev);
    } catch (error) {
      console.error('Error in togglePlayPause:', error);
    }
  }, []);

  // Ensure currentVideo is valid
  const safeCurrentVideo = Math.max(0, Math.min(currentVideo, videos.length - 1));
  const currentVideoData = videos[safeCurrentVideo];

  if (!videos || videos.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">No videos available</p>
      </div>
    );
  }

  if (!currentVideoData) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-400">Loading video data...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Main Video Player */}
      <Card className="album-card">
        <CardHeader>
          <CardTitle className="text-2xl text-blue-400">
            {currentVideoData.title || 'Loading...'}
          </CardTitle>
          <CardDescription className="text-gray-300">
            {currentVideoData.description || ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-video mb-6">
            {currentVideoData.embedUrl ? (
              <iframe
                key={`video-${safeCurrentVideo}-${currentVideoData.id}`}
                src={currentVideoData.embedUrl}
                title={currentVideoData.title || 'Music Video'}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded-lg"
              />
            ) : (
              <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                <p className="text-gray-400">Loading video...</p>
              </div>
            )}
          </div>

          {/* Video Controls */}
          <div className="flex items-center justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={prevVideo}
              className="tech-button"
              data-testid="prev-video-btn"
              type="button"
            >
              <SkipBack className="w-5 h-5" />
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={togglePlayPause}
              className="tech-button w-12 h-12"
              data-testid="play-pause-btn"
              type="button"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </Button>
            
            <Button
              variant="outline"
              size="icon"
              onClick={nextVideo}
              className="tech-button"
              data-testid="next-video-btn"
              type="button"
            >
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          <div className="text-center mt-4 text-gray-400">
            Video {safeCurrentVideo + 1} of {videos.length}
          </div>
        </CardContent>
      </Card>

      {/* Video Playlist */}
      <Card className="tech-border">
        <CardHeader>
          <CardTitle className="text-xl text-red-400">Video Playlist</CardTitle>
          <CardDescription>All music videos from DEV 404</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-96 overflow-y-auto">
            {videos.map((video, index) => {
              if (!video) return null;
              
              return (
                <button
                  key={`playlist-${video.id}-${index}`}
                  onClick={() => selectVideo(index)}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-300 text-left w-full ${
                    index === safeCurrentVideo
                      ? 'bg-blue-500/20 border border-blue-500/50'
                      : 'bg-slate-800/50 hover:bg-slate-700/50 border border-transparent'
                  }`}
                  data-testid={`video-${index}`}
                  type="button"
                >
                  <h4 className="font-medium text-white mb-1">{video.title || 'Untitled'}</h4>
                  <p className="text-sm text-gray-400">{video.description || 'No description'}</p>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VideoPlayer;