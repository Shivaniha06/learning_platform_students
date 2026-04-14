
"use client"

import { useState } from "react"
import { resumeDraftGenerator, ResumeDraftGeneratorInput } from "@/ai/flows/resume-draft-generator-flow"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { FileText, Plus, Sparkles, Trash2, Download, Copy, Check } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function ResumePage() {
  const [formData, setFormData] = useState({
    userName: "John Doe",
    skills: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
    projects: [
      { name: "CogniSkill Dashboard", description: "A learning analytics dashboard built with Next.js and Tailwind." }
    ]
  })
  const [newSkill, setNewSkill] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [resumeContent, setResumeContent] = useState<string | null>(null)
  const [isCopied, setIsCopied] = useState(false)

  const handleGenerate = async () => {
    setIsLoading(true)
    try {
      const result = await resumeDraftGenerator(formData)
      setResumeContent(result)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const addSkill = () => {
    if (newSkill.trim()) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }))
      setNewSkill("")
    }
  }

  const removeSkill = (index: number) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }))
  }

  const copyToClipboard = () => {
    if (resumeContent) {
      navigator.clipboard.writeText(resumeContent)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-6xl mx-auto">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">AI Resume Builder</h1>
        <p className="text-muted-foreground">Instantly draft a professional resume based on your acquired skills and completed projects.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card className="border-none shadow-md">
          <CardHeader>
            <CardTitle>Professional Details</CardTitle>
            <CardDescription>We'll use this info to tailor your resume.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input 
                value={formData.userName} 
                onChange={(e) => setFormData(p => ({...p, userName: e.target.value}))} 
              />
            </div>

            <div className="space-y-3">
              <Label>Skills</Label>
              <div className="flex gap-2">
                <Input 
                  placeholder="e.g. Docker, Python..." 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                />
                <Button size="icon" variant="outline" onClick={addSkill}><Plus className="w-4 h-4" /></Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, i) => (
                  <Badge key={i} variant="secondary" className="px-3 py-1 gap-1">
                    {skill}
                    <button onClick={() => removeSkill(i)} className="hover:text-destructive">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Recent Projects</Label>
                <Button size="sm" variant="ghost" onClick={() => setFormData(p => ({...p, projects: [...p.projects, {name: "", description: ""}]}))}>
                  Add Project
                </Button>
              </div>
              {formData.projects.map((project, i) => (
                <div key={i} className="p-4 rounded-lg border bg-muted/20 space-y-3">
                  <Input 
                    placeholder="Project Name" 
                    value={project.name} 
                    onChange={(e) => {
                      const n = [...formData.projects]
                      n[i].name = e.target.value
                      setFormData(p => ({...p, projects: n}))
                    }}
                  />
                  <Textarea 
                    placeholder="Short description of what you built..." 
                    value={project.description}
                    onChange={(e) => {
                      const n = [...formData.projects]
                      n[i].description = e.target.value
                      setFormData(p => ({...p, projects: n}))
                    }}
                  />
                </div>
              ))}
            </div>
          </CardContent>
          <CardFooter>
            <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
              {isLoading ? "Generating Draft..." : <><Sparkles className="mr-2 h-4 w-4" /> Generate AI Draft</>}
            </Button>
          </CardFooter>
        </Card>

        <div className="space-y-6">
          {!resumeContent && !isLoading ? (
            <div className="h-full min-h-[500px] border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-12 text-center text-muted-foreground bg-muted/5">
              <FileText className="w-16 h-16 mb-4 opacity-20" />
              <h3 className="text-xl font-bold text-foreground opacity-60">No draft generated yet</h3>
              <p>Fill out the form and click generate to see your AI-crafted resume here.</p>
            </div>
          ) : (
            <Card className="border-none shadow-xl min-h-[500px] flex flex-col overflow-hidden bg-white">
              <CardHeader className="bg-muted/30 border-b py-4 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-medium">Resume Draft Output</CardTitle>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={copyToClipboard}>
                    {isCopied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                    {isCopied ? "Copied" : "Copy"}
                  </Button>
                  <Button size="sm" variant="outline"><Download className="w-4 h-4 mr-2" /> PDF</Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 p-8 overflow-auto font-body whitespace-pre-wrap leading-relaxed text-sm">
                {isLoading ? (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-32 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                ) : (
                  resumeContent
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
