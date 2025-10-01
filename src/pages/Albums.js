import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Play, Pause, Music, Calendar, Disc, ExternalLink } from 'lucide-react';

const Albums = () => {
  const [currentPlaying, setCurrentPlaying] = useState(null);

  const albums = [
    {
      title: "Movies, Lies, and War",
      description: "New Album",
      embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?si=e1Z2tCvOKwc_iGcD&list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw&fs=1&modestbranding=1&rel=0",
      playUrl: "https://www.youtube-nocookie.com/embed/videoseries?si=e1Z2tCvOKwc_iGcD&list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw&fs=1&modestbranding=1&rel=0&autoplay=1",
      directUrl: "https://www.youtube.com/playlist?list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw",
      year: "2024",
      genre: "Digital Rock",
      status: "Latest",
      tracks: 8
    },
    {
      title: "Fractured Horizons",
      description: "Album",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_mMAopvO3gpyJ5M143_JGK7WGzctI-vm2M&fs=1&modestbranding=1&rel=0",
      playUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_mMAopvO3gpyJ5M143_JGK7WGzctI-vm2M&fs=1&modestbranding=1&rel=0&autoplay=1",
      directUrl: "https://www.youtube.com/playlist?list=OLAK5uy_mMAopvO3gpyJ5M143_JGK7WGzctI-vm2M",
      year: "2024",
      genre: "Experimental Rock",
      status: "Featured",
      tracks: 10
    },
    {
      title: "BROKEN",
      description: "Third Studio Album",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_mgbjUkaeNGAw52C-6PSWgUJ_cYoJp4skI&fs=1&modestbranding=1&rel=0",
      playUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_mgbjUkaeNGAw52C-6PSWgUJ_cYoJp4skI&fs=1&modestbranding=1&rel=0&autoplay=1",
      directUrl: "https://www.youtube.com/playlist?list=OLAK5uy_mgbjUkaeNGAw52C-6PSWgUJ_cYoJp4skI",
      year: "2023",
      genre: "Alternative Rock",
      status: "Popular",
      tracks: 9
    },
    {
      title: "Hello, World!",
      description: "Debut Album",
      embedUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_l5VwiQtYvUpLvL9eC1qym-mN5oAC_hgo0&fs=1&modestbranding=1&rel=0",
      playUrl: "https://www.youtube.com/embed/videoseries?list=OLAK5uy_l5VwiQtYvUpLvL9eC1qym-mN5oAC_hgo0&fs=1&modestbranding=1&rel=0&autoplay=1",
      directUrl: "https://www.youtube.com/playlist?list=OLAK5uy_l5VwiQtYvUpLvL9eC1qym-mN5oAC_hgo0",
      year: "2022",
      genre: "Tech Rock",
      status: "Debut",
      tracks: 12
    }
  ];

  const handlePlayPause = useCallback((albumIndex) => {
    try {
      if (typeof albumIndex !== 'number' || albumIndex < 0 || albumIndex >= albums.length) {
        console.error('Invalid album index:', albumIndex);
        return;
      }

      if (currentPlaying === albumIndex) {
        setCurrentPlaying(null);
      } else {
        setCurrentPlaying(albumIndex);
      }

    } catch (error) {
      console.error('Error in handlePlayPause:', error);
    }
  }, [currentPlaying, albums.length]);

  const openInYouTube = useCallback((directUrl) => {
    try {
      if (directUrl && typeof directUrl === 'string') {
        window.open(directUrl, '_blank', 'noopener,noreferrer');
      }
    } catch (error) {
      console.error('Error opening YouTube:', error);
    }
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Latest': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'Featured': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Popular': return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Debut': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Disc className="w-12 h-12 text-blue-400 mr-4" />
            <h1 className="text-5xl font-bold text-white dev-glow">Album Collection</h1>
          </div>
          <p className="text-xl text-gray-300 mb-8">
            Four albums of code-inspired rock music from the digital underground
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              <Music className="w-4 h-4 mr-2" />
              4 Studio Albums
            </Badge>
            <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
              39 Total Tracks
            </Badge>
            <Badge variant="outline" className="bg-gray-500/20 text-gray-400 border-gray-500/30">
               2025
            </Badge>
          </div>
        </div>
      </section>

      {/* Albums Grid - Same style as Home page */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {albums.map((album, albumIndex) => {
              if (!album) return null;
              
              return (
                <Card key={`album-${albumIndex}`} className="album-card" data-testid={`featured-album-${albumIndex}`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-2xl text-white">{album.title}</CardTitle>
                      <Badge variant="outline" className={getStatusColor(album.status)}>
                        {album.status}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-300">
                      {album.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video">
                      <iframe
                        key={`iframe-${albumIndex}-${currentPlaying === albumIndex ? 'playing' : 'stopped'}`}
                        src={currentPlaying === albumIndex ? album.playUrl : album.embedUrl}
                        title={album.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full rounded-lg"
                      ></iframe>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Playing Status - Same style as Home page */}
          {currentPlaying !== null && currentPlaying < albums.length && (
            <div className="mt-16 text-center">
              <div className="inline-flex items-center space-x-2 bg-blue-500/20 border border-blue-500/30 rounded-lg px-4 py-2">
                <Music className="w-5 h-5 text-blue-400 animate-spin" />
                <span className="text-blue-400 font-semibold">
                  Now Playing: {albums[currentPlaying]?.title || 'Unknown Album'}
                </span>
              </div>
            </div>
          )}

          {/* Call to Action - Same style as Home page */}
          <div className="mt-16 text-center">
            <Card className="tech-border max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-white mb-4">
                  Discover More Music
                </h3>
                <p className="text-gray-300 mb-6">
                  Want to stay updated with new releases and behind-the-scenes content from DEV 404?
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="tech-button" 
                    onClick={() => window.location.href = '/'}
                    data-testid="subscribe-music-btn"
                  >
                    <Music className="w-4 h-4 mr-2" />
                    Subscribe for Updates
                  </Button>
                  <Button 
                    variant="outline" 
                    className="tech-button" 
                    onClick={() => window.location.href = '/videos'}
                    data-testid="watch-videos-btn"
                  >
                    Watch Music Videos
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Albums;