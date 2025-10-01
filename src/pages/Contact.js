import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Separator } from '../components/ui/separator';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  Youtube, 
  Facebook, 
  Twitter, 
  Music2,
  MapPin,
  Clock,
  Phone
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const socialLinks = [
    { 
      icon: Youtube, 
      url: "https://www.youtube.com/@DEV_Music_404", 
      color: "text-red-500",
      label: "@DEV_Music_404"
    },
    { 
      icon: Music2, 
      url: "https://open.spotify.com/artist/7lvmTahHl3ViENKZrWjsG4?si=uoxP-bxMQ_yQm_OsxkBBaQ", 
      color: "text-green-500",
      label: "DEV 404 on Spotify"
    },
    { 
      icon: Facebook, 
      url: "https://www.facebook.com/profile.php?id=61578195951086", 
      color: "text-blue-500",
      label: "DEV 404 Facebook"
    },
    { 
      icon: Twitter, 
      url: "https://twitter.com/dev_40435715", 
      color: "text-sky-400",
      label: "@dev_40435715"
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Using Formspree for form handling (as in original)
      const response = await fetch('https://formspree.io/f/xkgzpnvw', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitMessage('Message sent successfully! Thanks for reaching out.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitMessage('Error sending message. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Error sending message. Please try again.');
      console.error('Contact form error:', error);
    }

    setIsSubmitting(false);
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <MessageSquare className="w-12 h-12 text-blue-400 mr-4" />
            <h1 className="text-5xl font-bold text-white">Get In Touch</h1>
          </div>
          <p className="text-xl text-gray-300 mb-8">
            Connect with DEV 404 - Let's talk music, code, and everything in between
          </p>
        </div>
      </section>

      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="tech-border">
              <CardHeader>
                <CardTitle className="text-2xl text-white flex items-center">
                  <Send className="w-6 h-6 mr-3 text-blue-400" />
                  Send a Message
                </CardTitle>
                <CardDescription>
                  Got questions about collaborations, bookings, or just want to say hi?
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400"
                      data-testid="contact-name-input"
                    />
                    <Input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400"
                      data-testid="contact-email-input"
                    />
                  </div>
                  
                  <Input
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400"
                    data-testid="contact-subject-input"
                  />
                  
                  <Textarea
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={6}
                    className="bg-slate-800/50 border-blue-500/30 text-white placeholder-gray-400 resize-none"
                    data-testid="contact-message-input"
                  />
                  
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full tech-button"
                    data-testid="contact-submit-btn"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                    <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
                
                {submitMessage && (
                  <div className="mt-4 p-3 rounded-lg bg-blue-500/20 border border-blue-500/30 text-blue-400 text-center" data-testid="contact-message-status">
                    {submitMessage}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact Info & Social */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <Card className="tech-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-white flex items-center">
                    <Mail className="w-6 h-6 mr-3 text-red-400" />
                    Direct Contact
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <Mail className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Email</p>
                      <a 
                        href="mailto:DEV@devmusic404.com" 
                        className="text-white hover:text-blue-400 transition-colors"
                        data-testid="contact-email-link"
                      >
                        DEV@devmusic404.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <Clock className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Response Time</p>
                      <p className="text-white">Usually within 24 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <MapPin className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-gray-400 text-sm">Location</p>
                      <p className="text-white">Digital Realm</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="tech-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Follow DEV 404</CardTitle>
                  <CardDescription>
                    Stay connected across all platforms
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {socialLinks.map(({ icon: Icon, url, color, label }, index) => (
                      <a
                        key={index}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-4 p-3 rounded-lg bg-slate-800/30 hover:bg-slate-700/50 transition-colors group"
                        data-testid={`social-contact-${index}`}
                      >
                        <Icon className={`w-6 h-6 ${color}`} />
                        <div>
                          <p className="text-white group-hover:text-blue-400 transition-colors">
                            {label}
                          </p>
                          <p className="text-sm text-gray-400">
                            {url.replace('https://www.', '').replace('https://', '')}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Collaboration */}
              <Card className="tech-border">
                <CardHeader>
                  <CardTitle className="text-2xl text-white">Collaboration</CardTitle>
                  <CardDescription>
                    Open to working with fellow developers and musicians
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-gray-300">
                    <p>• Music production & songwriting</p>
                    <p>• Live streaming collaborations</p>
                    <p>• Open source projects with musical themes</p>
                    <p>• Tech conference performances</p>
                    <p>• Podcast appearances</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;