
"use client"

import { useState } from "react"
import { practiceTaskGenerator, PracticeTaskGeneratorOutput } from "@/ai/flows/practice-task-generator-flow"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CheckCircle2, ChevronRight, Play, RefreshCw, XCircle } from "lucide-react"

export default function PracticePage() {
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState<PracticeTaskGeneratorOutput | null>(null)
  const [settings, setSettings] = useState({
    domain: "Full Stack Development",
    level: "Beginner" as const,
    topic: "React State Management"
  })
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [isAnswered, setIsAnswered] = useState(false)
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null)

  const generateTasks = async () => {
    setIsLoading(true)
    setData(null)
    setCurrentTaskIndex(0)
    setIsAnswered(false)
    setIsCorrect(null)
    setSelectedAnswer("")
    
    try {
      const result = await practiceTaskGenerator(settings)
      setData(result)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const checkAnswer = () => {
    if (!data) return
    const currentTask = data.tasks[currentTaskIndex]
    const correct = selectedAnswer === currentTask.correct_answer
    setIsCorrect(correct)
    setIsAnswered(true)
  }

  const nextTask = () => {
    setCurrentTaskIndex(prev => prev + 1)
    setSelectedAnswer("")
    setIsAnswered(false)
    setIsCorrect(null)
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-headline font-bold">Practice Studio</h1>
          <p className="text-muted-foreground">AI-generated challenges tailored to your learning path.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Select value={settings.level} onValueChange={(v: any) => setSettings(s => ({...s, level: v}))}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={generateTasks} disabled={isLoading}>
            {isLoading ? <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
            Generate New Tasks
          </Button>
        </div>
      </div>

      {!data && !isLoading && (
        <Card className="border-dashed border-2 bg-transparent text-center py-16">
          <CardContent className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold">Ready to test your skills?</h3>
              <p className="text-muted-foreground">Select your topic and level, then hit generate for custom AI practice tasks.</p>
            </div>
            <div className="w-full max-w-sm">
              <Label className="text-left block mb-2">Topic Focus</Label>
              <Input 
                value={settings.topic} 
                onChange={(e) => setSettings(s => ({...s, topic: e.target.value}))}
                placeholder="e.g. JavaScript Closures, SQL Joins..."
              />
            </div>
          </CardContent>
        </Card>
      )}

      {isLoading && (
        <div className="space-y-4">
          <Skeleton className="h-[400px] w-full" />
        </div>
      )}

      {data && (
        <Card className="border-none shadow-lg max-w-3xl mx-auto">
          <CardHeader className="bg-primary/5 border-b flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg">Task {currentTaskIndex + 1} of {data.tasks.length}</CardTitle>
              <CardDescription>{data.tasks[currentTaskIndex].type} Challenge</CardDescription>
            </div>
            <Badge variant="outline" className="bg-background">{settings.level}</Badge>
          </CardHeader>
          <CardContent className="pt-8 space-y-6">
            <div className="text-lg font-medium leading-relaxed">
              {data.tasks[currentTaskIndex].question.split('__BLANK__').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && <span className="px-4 py-1 border-b-2 border-primary mx-1 text-primary italic font-bold">________</span>}
                </span>
              ))}
            </div>

            {data.tasks[currentTaskIndex].type === 'MCQ' && (
              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer} className="space-y-3">
                {data.tasks[currentTaskIndex].options?.map((option, i) => (
                  <div key={i} className={`flex items-center space-x-3 p-4 rounded-xl border transition-colors cursor-pointer hover:bg-muted/50 ${selectedAnswer === option ? 'border-primary bg-primary/5' : 'border-border'}`}>
                    <RadioGroupItem value={option} id={`option-${i}`} />
                    <Label htmlFor={`option-${i}`} className="flex-1 cursor-pointer font-normal">{option}</Label>
                  </div>
                ))}
              </RadioGroup>
            )}

            {data.tasks[currentTaskIndex].type === 'Coding Challenge' && (
              <div className="space-y-4">
                <div className="bg-[#1e1e1e] p-4 rounded-lg font-code text-sm text-gray-300">
                  <pre>{data.tasks[currentTaskIndex].code_template || "// Your code here"}</pre>
                </div>
                <Input 
                  placeholder="Enter your answer or key part of the solution..." 
                  value={selectedAnswer}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                />
              </div>
            )}

            {isAnswered && (
              <div className={`p-4 rounded-xl flex items-start gap-3 animate-in fade-in zoom-in duration-300 ${isCorrect ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-destructive/10 text-destructive border border-destructive/20'}`}>
                {isCorrect ? <CheckCircle2 className="w-5 h-5 mt-0.5" /> : <XCircle className="w-5 h-5 mt-0.5" />}
                <div>
                  <p className="font-bold">{isCorrect ? 'Brilliant! That is correct.' : 'Not quite right.'}</p>
                  <p className="text-sm opacity-90 mt-1">{data.tasks[currentTaskIndex].explanation || `The correct answer was: ${data.tasks[currentTaskIndex].correct_answer}`}</p>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="bg-muted/20 border-t p-6 flex justify-between">
            <Button variant="ghost" onClick={() => generateTasks()}>New Session</Button>
            {!isAnswered ? (
              <Button onClick={checkAnswer} disabled={!selectedAnswer}>Submit Answer</Button>
            ) : (
              currentTaskIndex < data.tasks.length - 1 ? (
                <Button onClick={nextTask}>Next Task <ChevronRight className="ml-2 w-4 h-4" /></Button>
              ) : (
                <Button onClick={generateTasks} variant="secondary">Finish & Generate More</Button>
              )
            )}
          </CardFooter>
        </Card>
      )}
    </div>
  )
}

import { Skeleton } from "@/components/ui/skeleton"
import { Sparkles } from "lucide-react"
