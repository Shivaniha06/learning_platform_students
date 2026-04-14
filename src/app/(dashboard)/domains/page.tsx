
"use client"

import Image from "next/image"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { ArrowRight, ChevronRight } from "lucide-react"

const domains = [
  {
    id: "full-stack",
    title: "Full Stack Development",
    description: "Master both frontend and backend technologies to build complete web applications.",
    level: "Intermediate",
    roles: ["Frontend Developer", "Backend Developer", "Full Stack Engineer"],
    image: PlaceHolderImages.find(img => img.id === "full-stack")?.imageUrl,
    color: "bg-blue-500/10 text-blue-700 border-blue-200"
  },
  {
    id: "data-science",
    title: "Data Science",
    description: "Extract insights from complex data sets using statistical methods and machine learning.",
    level: "Advanced",
    roles: ["Data Analyst", "Machine Learning Engineer", "Data Scientist"],
    image: PlaceHolderImages.find(img => img.id === "data-science")?.imageUrl,
    color: "bg-purple-500/10 text-purple-700 border-purple-200"
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Build intelligent systems that learn from data and automate complex tasks.",
    level: "Advanced",
    roles: ["AI Researcher", "NLP Specialist", "ML Ops Engineer"],
    image: PlaceHolderImages.find(img => img.id === "ai-ml")?.imageUrl,
    color: "bg-indigo-500/10 text-indigo-700 border-indigo-200"
  },
  {
    id: "web-dev",
    title: "Modern Web Dev",
    description: "Focus on modern frameworks like React, Next.js, and high-performance web design.",
    level: "Beginner",
    roles: ["UI Developer", "React Developer", "Web Architect"],
    image: PlaceHolderImages.find(img => img.id === "web-dev")?.imageUrl,
    color: "bg-emerald-500/10 text-emerald-700 border-emerald-200"
  }
]

export default function DomainsPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">Choose Your Path</h1>
        <p className="text-muted-foreground">Select a career domain to unlock structured roadmaps and expert-led modules.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {domains.map((domain) => (
          <Card key={domain.id} className="overflow-hidden border-none shadow-md group">
            <div className="relative h-48 w-full overflow-hidden">
              <Image 
                src={domain.image || ""} 
                alt={domain.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                data-ai-hint="learning coding"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <Badge className="absolute top-4 right-4 bg-white/20 backdrop-blur-md text-white border-none">
                {domain.level}
              </Badge>
            </div>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {domain.title}
                <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {domain.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {domain.roles.map((role) => (
                  <Badge key={role} variant="secondary" className="font-normal">
                    {role}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="pt-0">
              <Button className="w-full group/btn" variant="default">
                Select Domain <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="bg-primary/5 rounded-xl p-8 border border-primary/10">
        <div className="max-w-2xl">
          <h3 className="text-xl font-headline font-bold mb-2">Not sure where to start?</h3>
          <p className="text-muted-foreground mb-6">Take our short cognitive skill assessment to get personalized recommendations based on your background and interests.</p>
          <Button variant="outline" className="bg-background">Start Assessment</Button>
        </div>
      </div>
    </div>
  )
}
