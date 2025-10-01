import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Music, Users, Mail, Github, Youtube, Twitter, Facebook } from 'lucide-react';
import AudioVisualizer from '../components/AudioVisualizer';

const Home = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [signupCount, setSignupCount] = useState(127); // Static frontend count

  // Featured albums data
  const featuredAlbums = [
    {
      title: "Movies, Lies, and War",
      description: "New Album",
      embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?si=e1Z2tCvOKwc_iGcD&list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw&fs=1&modestbranding=1&rel=0",
      playUrl: "https://www.youtube-nocookie.com/embed/videoseries?si=e1Z2tCvOKwc_iGcD&list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw&fs=1&modestbranding=1&rel=0&autoplay=1",
      directUrl: "https://www.youtube.com/playlist?list=OLAK5uy_lZ-WxdDVUHWZlbYHoUMR26Wg53MiBuBFw",
      badge: "Latest"
    },
    {
      title: "Fractured Horizons",
      description: "Album",
      embedUrl: "https://www.youtube.com/embed/videoseries?si=dmK9mknN0vEmsbPL&list=OLAK5uy_mMAopvO3gpyJ5M143_JGK7WGzctI-vm2M&fs=1&modestbranding=1&rel=0",
      badge: "Featured"
    }
  ];

  const socialLinks = [
    { icon: Youtube, url: "https://www.youtube.com/@DEV_Music_404", color: "text-red-500" },
    { icon: Facebook, url: "https://www.facebook.com/profile.php?id=61578195951086", color: "text-blue-500" },
    { icon: Twitter, url: "https://twitter.com/dev_40435715", color: "text-sky-400" },
    { icon: Github, url: "https://github.com", color: "text-gray-300" }
  ];

  // Simulate audio playing
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPlaying(Math.random() > 0.7);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleEmailSignup = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      // Use Formspree as in original app.js
      const response = await fetch('https://formspree.io/f/xkgzpnvw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          name: name || undefined
        }),
      });

      if (response.ok) {
        setSubmitMessage('Thanks for joining the DEV 404 community! 🚀');
        setEmail('');
        setName('');
        // Increment static count
        setSignupCount(prev => prev + 1);
      } else {
        setSubmitMessage('Error signing up. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Error signing up. Please try again.');
      console.error('Signup error:', error);
    }
    
    setIsSubmitting(false);
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <div className="pt-16">
      {/* Hero Section - Above Featured Albums */}
      <section className="relative py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          {/* Audio Visualizer */}
          <div className="mb-6 flex justify-center">
            <AudioVisualizer isPlaying={isPlaying} />
          </div>
          
          <div className="mb-6">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 dev-glow">
              DEV <span className="text-red-500">404</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-3">
              Full-Stack Web Developer Turned Sonic Architect
            </p>
            <p className="text-base text-gray-400 max-w-2xl mx-auto">
              Full-Stack Wizard of sound and syntax, building from the static.
              Where code meets melody, and bugs become beats.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              <Music className="w-4 h-4 mr-2" />
              Rock Developer
            </Badge>
            <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
              4 Albums Released
            </Badge>
            <Badge variant="outline" className="bg-gray-500/20 text-gray-400 border-gray-500/30">
              14 Music Videos
            </Badge>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-4 mb-8">
            {socialLinks.map(({ icon: Icon, url, color }, index) => (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={`social-button ${color}`}
                data-testid={`social-link-${index}`}
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Albums - Now After Hero Section */}
      <section className="py-16 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-blue-400">Featured Albums</h2>
            <p className="text-gray-300 text-lg">Latest releases from the digital underground</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredAlbums.map((album, index) => (
              <Card key={index} className="album-card" data-testid={`featured-album-${index}`}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl text-white">{album.title}</CardTitle>
                    <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
                      {album.badge}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-300">
                    {album.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video">
                    <iframe
                      src={album.embedUrl}
                      title={album.title}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full rounded-lg"
                    ></iframe>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Email Signup */}
      <section className="py-16 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="tech-border">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-white mb-2">
                Join the <span className="text-blue-400">DEV Community</span>
              </CardTitle>
              <CardDescription className="text-gray-300 text-lg">
                Get notified about new releases, behind-the-scenes content, and exclusive tracks.
              </CardDescription>
              
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEmailSignup} className="space-y-4">
                <Input
                  type="text"
                  placeholder="Your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400"
                  data-testid="signup-name-input"
                />
                <Input
                  type="email"
                  placeholder="your.email@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400"
                  data-testid="signup-email-input"
                />
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full tech-button"
                  data-testid="signup-submit-btn"
                >
                  {isSubmitting ? 'Joining...' : 'Join the Community'}
                </Button>
              </form>
              
              {submitMessage && (
                <div className="mt-4 p-3 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 text-center" data-testid="signup-message">
                  {submitMessage}
                </div>
              )}

              <Separator className="my-6 bg-gray-600" />
              
              <div className="text-center text-gray-400">
                <Mail className="w-4 h-4 inline mr-2" />
                Contact: <a href="mailto:DEV@devmusic404.com" className="text-blue-400 hover:underline">
                  DEV@devmusic404.com
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;