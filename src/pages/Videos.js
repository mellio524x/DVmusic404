import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Video, Play, Eye } from 'lucide-react';
import VideoPlayer from '../components/VideoPlayer';

const Videos = () => {
  return (
    <div className="pt-16">
      {/* Header */}
      <section className="py-16 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-6">
            <Video className="w-12 h-12 text-red-400 mr-4" />
            <h1 className="text-5xl font-bold text-white">Music Videos</h1>
          </div>
          <p className="text-xl text-gray-300 mb-8">
            Visual stories from DEV 404
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/30">
              <Play className="w-4 h-4 mr-2" />
              14 Music Videos
            </Badge>
            <Badge variant="outline" className="bg-blue-500/20 text-blue-400 border-blue-500/30">
              4K Ultra HD
            </Badge>
            <Badge variant="outline" className="bg-gray-500/20 text-gray-400 border-gray-500/30">
              <Eye className="w-4 h-4 mr-2" />
              Director's Cut
            </Badge>
          </div>
        </div>
      </section>

      {/* Video Player Section */}
      <section className="pb-20 px-4">
        <div className="max-w-6xl mx-auto">
          <VideoPlayer />

          {/* About Videos */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="tech-border">
              <CardHeader>
                <CardTitle className="text-xl text-blue-400">Visual Storytelling</CardTitle>
                <CardDescription>
                  Behind the lens of DEV 404's creative process
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 leading-relaxed">
                 Each music video is a visual exploration of where technology 
                 and human emotion meet. The goal is to take a core concept or
                  feeling and build a compelling visual narrative around it, 
                  telling a story through the fusion of sound and imagery.
                </p>
              </CardContent>
            </Card>

            <Card className="tech-border">
              <CardHeader>
                <CardTitle className="text-xl text-red-400">Production Notes</CardTitle>
                <CardDescription>
                  The making of digital rock anthems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 leading-relaxed">
                  Each video is brought to life using custom-built AI 
                  models that generate a vast library of unique, 5-second
                   visual clips. From there, these individual moments are
                    painstakingly selected and sequenced, followed by extensive 
                    editing and visual effects work to weave them into a seamless
                     and compelling narrative that flows with the music.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Video Categories */}
          <div className="mt-12">
            <Card className="tech-border">
              <CardHeader>
                <CardTitle className="text-2xl text-white">Video Categories</CardTitle>
                <CardDescription>
                  Explore different themes and styles across the collection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 rounded-lg bg-slate-800/30" data-testid="category-coding">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Play className="w-6 h-6 text-blue-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Big Governmet</h3>
                    <p className="text-sm text-gray-400">
                      what happens when Governmet over reaches
                    </p>
                  </div>

                  <div className="text-center p-4 rounded-lg bg-slate-800/30" data-testid="category-narrative">
                    <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Video className="w-6 h-6 text-red-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Narrative Stories</h3>
                    <p className="text-sm text-gray-400">
                      Cinematic tales 
                    </p>
                  </div>

                  <div className="text-center p-4 rounded-lg bg-slate-800/30" data-testid="category-abstract">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Eye className="w-6 h-6 text-purple-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2">Abstract Visuals</h3>
                    <p className="text-sm text-gray-400">
                      Digital art meets musical expression
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Videos;