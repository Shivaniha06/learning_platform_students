
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from "recharts"
import { 
  CheckCircle2, 
  Clock, 
  Flame, 
  TrendingUp,
  BookOpen,
  Code2
} from "lucide-react"

const statsData = [
  {
    label: "Course Completion",
    value: "68%",
    icon: CheckCircle2,
    color: "text-blue-500",
    progress: 68
  },
  {
    label: "Daily Streak",
    value: "12 Days",
    icon: Flame,
    color: "text-orange-500",
    progress: 85
  },
  {
    label: "Study Time",
    value: "24.5 hrs",
    icon: Clock,
    color: "text-purple-500",
    progress: 45
  },
  {
    label: "Skill Score",
    value: "1,240 XP",
    icon: TrendingUp,
    color: "text-emerald-500",
    progress: 72
  }
]

const skillProgress = [
  { name: "React", score: 85 },
  { name: "Node.js", score: 62 },
  { name: "Tailwind", score: 90 },
  { name: "Python", score: 45 },
  { name: "SQL", score: 70 },
]

const activityData = [
  { day: "Mon", tasks: 4 },
  { day: "Tue", tasks: 7 },
  { day: "Wed", tasks: 5 },
  { day: "Thu", tasks: 8 },
  { day: "Fri", tasks: 6 },
  { day: "Sat", tasks: 9 },
  { day: "Sun", tasks: 3 },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-headline font-bold">Welcome back, John!</h1>
        <p className="text-muted-foreground">You've made great progress this week. Keep it up!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsData.map((stat) => (
          <Card key={stat.label} className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <stat.icon className={`w-4 h-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold mb-2">{stat.value}</div>
              <Progress value={stat.progress} className="h-1.5" />
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle>Skill Progression</CardTitle>
            <CardDescription>Visualizing your current mastery across core domains</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillProgress}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Upcoming Tasks</CardTitle>
            <CardDescription>Deadlines and practice goals</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "React State MCQ", time: "Today, 4:00 PM", icon: BookOpen, type: "Practice" },
                { title: "Node API Project", time: "Tomorrow", icon: Code2, type: "Project" },
                { title: "CSS Grid Workshop", time: "2 days left", icon: BookOpen, type: "Learning" },
              ].map((task, i) => (
                <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center border shadow-sm">
                    <task.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{task.title}</p>
                    <p className="text-xs text-muted-foreground">{task.time} • {task.type}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader>
          <CardTitle>Activity Insights</CardTitle>
          <CardDescription>Learning intensity over the last 7 days</CardDescription>
        </CardHeader>
        <CardContent className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={activityData}>
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              />
              <Line 
                type="monotone" 
                dataKey="tasks" 
                stroke="hsl(var(--accent))" 
                strokeWidth={3} 
                dot={{ r: 4, fill: "hsl(var(--accent))" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
