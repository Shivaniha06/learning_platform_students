
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  BookOpen, 
  Code, 
  Video, 
  Download, 
  ChevronRight, 
  PlayCircle,
  Bookmark,
  CheckCircle
} from "lucide-react"

const lessons = [
  { id: 1, title: "Introduction to React Context", type: "theory", duration: "10 min", completed: true },
  { id: 2, title: "Creating your first Context Provider", type: "video", duration: "15 min", completed: true },
  { id: 3, title: "Consuming Context with hooks", type: "code", duration: "25 min", completed: false },
  { id: 4, title: "Advanced Patterns: Reducers", type: "theory", duration: "20 min", completed: false },
]

export default function LearningPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Lesson Navigation */}
      <aside className="w-full lg:w-80 shrink-0 space-y-4">
        <h2 className="text-xl font-headline font-bold mb-4">React Mastery</h2>
        <div className="space-y-2">
          {lessons.map((lesson) => (
            <div 
              key={lesson.id} 
              className={`p-3 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                lesson.id === 3 ? 'bg-primary/5 border-primary shadow-sm' : 'hover:bg-muted/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${lesson.completed ? 'bg-emerald-500/10 text-emerald-500' : 'bg-muted text-muted-foreground'}`}>
                  {lesson.completed ? <CheckCircle className="w-4 h-4" /> : (
                    lesson.type === 'video' ? <Video className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold truncate max-w-[160px]">{lesson.title}</p>
                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 space-y-6">
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="bg-primary/10 text-primary border-none">Module 4: Advanced State Management</Badge>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon"><Bookmark className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon"><Download className="w-5 h-5" /></Button>
          </div>
        </div>

        <h1 className="text-3xl font-headline font-bold">Consuming Context with useContext Hook</h1>
        
        <Tabs defaultValue="theory" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1">
            <TabsTrigger value="theory">Concept Explanation</TabsTrigger>
            <TabsTrigger value="video">Video Tutorial</TabsTrigger>
            <TabsTrigger value="code">Try It Yourself</TabsTrigger>
          </TabsList>
          
          <TabsContent value="theory" className="mt-6 space-y-4">
            <div className="prose prose-blue max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                The <code className="font-code text-primary bg-primary/5 px-1 rounded">useContext</code> hook is the most straightforward way to subscribe to React context from within a functional component. It eliminates the need for render props and simplifies your component tree significantly.
              </p>
              <h3 className="text-xl font-bold mt-8 mb-4">Core Principles</h3>
              <ul className="space-y-3 list-disc pl-5">
                <li>Always receives the whole context object as its argument.</li>
                <li>Triggers a re-render when the closest <code className="font-code">Provider</code> updates.</li>
                <li>Can be used multiple times in a single component to consume different contexts.</li>
              </ul>
              
              <Card className="bg-muted/30 border-none my-8">
                <CardContent className="p-6">
                  <h4 className="font-bold flex items-center gap-2 mb-2"><Code className="w-4 h-4" /> Syntax Example</h4>
                  <pre className="font-code text-sm bg-muted rounded-lg p-4 overflow-x-auto">
{`const value = useContext(MyContext);`}
                  </pre>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="video" className="mt-6">
            <div className="aspect-video rounded-2xl bg-black flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer shadow-2xl">
              <Image 
                src="https://picsum.photos/seed/reactvideo/1200/675" 
                alt="Video Thumbnail"
                fill
                className="opacity-60 object-cover"
              />
              <PlayCircle className="w-20 h-20 text-white relative z-10 opacity-80 group-hover:scale-110 transition-transform" />
              <div className="absolute bottom-6 left-6 right-6 text-white z-10">
                <p className="text-sm font-medium opacity-80">Duration: 15:42</p>
                <h4 className="text-xl font-bold">Practical implementation of Context in Real-world Apps</h4>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="code" className="mt-6">
            <Card className="border-none shadow-xl overflow-hidden">
              <div className="bg-primary px-4 py-2 text-primary-foreground text-xs font-code flex items-center justify-between">
                <span>App.js</span>
                <Button size="sm" variant="secondary" className="h-7 text-[10px]">Run Code</Button>
              </div>
              <CardContent className="p-0">
                <div className="bg-[#1e1e1e] p-6 font-code text-sm text-blue-300 min-h-[400px]">
{`import React, { useContext } from 'react';
import { UserContext } from './UserContext';

function Profile() {
  const user = useContext(UserContext);

  return (
    <div className="card">
      <h2>User Profile</h2>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

export default Profile;`}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="pt-8 border-t flex justify-between">
          <Button variant="outline"><ChevronRight className="rotate-180 mr-2 w-4 h-4" /> Previous Lesson</Button>
          <Button>Mark as Completed & Continue <ChevronRight className="ml-2 w-4 h-4" /></Button>
        </div>
      </div>
    </div>
  )
}

import Image from "next/image"
