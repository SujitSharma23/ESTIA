import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock, BookOpen, AlertCircle, CheckCircle2, Plus, Trash2, Edit2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface Task {
  id: number;
  title: string;
  time: string;
  completed: boolean;
}

const Calendar_Page = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Review Calculus Notes", time: "2:00 PM", completed: true },
    { id: 2, title: "Complete Physics Problems", time: "4:00 PM", completed: false },
    { id: 3, title: "Read Chemistry Chapter 5", time: "6:00 PM", completed: false },
  ]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const upcomingDeadlines = [
    { id: 1, title: "Physics Assignment", subject: "Physics", date: "2025-11-18", priority: "high", studyTime: 2.5, requiredTime: 5 },
    { id: 2, title: "Chemistry Lab Report", subject: "Chemistry", date: "2025-11-20", priority: "medium", studyTime: 4, requiredTime: 4 },
    { id: 3, title: "Math Quiz", subject: "Mathematics", date: "2025-11-22", priority: "high", studyTime: 3, requiredTime: 6 },
    { id: 4, title: "English Essay", subject: "English", date: "2025-11-25", priority: "low", studyTime: 1, requiredTime: 3 },
  ];

  const weeklyProgress = [
    { day: "Mon", hours: 3.5, target: 4 },
    { day: "Tue", hours: 4.2, target: 4 },
    { day: "Wed", hours: 2.8, target: 4 },
    { day: "Thu", hours: 4.5, target: 4 },
    { day: "Fri", hours: 3.1, target: 4 },
    { day: "Sat", hours: 5.2, target: 6 },
    { day: "Sun", hours: 4.8, target: 6 },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive text-destructive-foreground";
      case "medium": return "bg-accent text-accent-foreground";
      case "low": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const toggleTaskComplete = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
  };

  const addTask = () => {
    if (newTaskTitle.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        title: newTaskTitle,
        time: newTaskTime || "TBD",
        completed: false
      }]);
      setNewTaskTitle("");
      setNewTaskTime("");
    }
  };

  const deleteTask = (taskId: number) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const updateTask = () => {
    if (editingTask) {
      setTasks(tasks.map(task => 
        task.id === editingTask.id ? editingTask : task
      ));
      setEditingTask(null);
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-8 pt-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold border-white px-0 py-2 text-black bg-[#e0ebff] w-full mx-0">
              Study Calendar
            </h1>
            <p className="text-muted-foreground mt-2">Plan your study sessions and track deadlines</p>
          </div>
          <Button className="bg-[#e0ebff] text-black hover:bg-blue-200">
            <Plus className="h-4 w-4 mr-2" />
            Add Deadline
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Compact Calendar */}
          <Card className="border-primary/20 shadow-lg">
            <CardContent className="p-4">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="w-full"
                classNames={{
                  months: "w-full",
                  month: "w-full space-y-2",
                  caption: "flex justify-center pt-1 relative items-center mb-2",
                  caption_label: "text-sm font-medium",
                  nav: "space-x-1 flex items-center",
                  nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 inline-flex items-center justify-center rounded-md border border-input hover:bg-accent",
                  nav_button_previous: "absolute left-1",
                  nav_button_next: "absolute right-1",
                  table: "w-full border-collapse",
                  head_row: "flex w-full",
                  head_cell: "text-muted-foreground rounded-md w-full font-normal text-[0.8rem] flex-1 text-center",
                  row: "flex w-full mt-1",
                  cell: "flex-1 text-center text-sm p-0 relative focus-within:relative focus-within:z-20",
                  day: "h-8 w-full p-0 font-normal hover:bg-accent hover:text-accent-foreground rounded-md transition-colors inline-flex items-center justify-center",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-accent/50 text-accent-foreground",
                  day_outside: "text-muted-foreground opacity-50",
                  day_disabled: "text-muted-foreground opacity-50",
                  day_hidden: "invisible",
                }}
              />
            </CardContent>
          </Card>

          {/* Dynamic Tasks */}
          <Card className="border-primary/20 shadow-lg lg:col-span-2">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Today's Tasks</CardTitle>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline">
                      <Plus className="h-4 w-4 mr-1" />
                      Add Task
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card">
                    <DialogHeader>
                      <DialogTitle>Add New Task</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 pt-4">
                      <div className="space-y-2">
                        <Label>Task Title</Label>
                        <Input 
                          placeholder="Enter task title..."
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Time</Label>
                        <Input 
                          placeholder="e.g., 3:00 PM"
                          value={newTaskTime}
                          onChange={(e) => setNewTaskTime(e.target.value)}
                        />
                      </div>
                      <Button onClick={addTask} className="w-full">Add Task</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {tasks.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <p>No tasks for today. Add one to get started!</p>
                </div>
              ) : (
                tasks.map(task => (
                  <div 
                    key={task.id} 
                    className={`flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors group ${
                      task.completed ? 'opacity-60' : ''
                    }`}
                  >
                    <Checkbox 
                      checked={task.completed}
                      onCheckedChange={() => toggleTaskComplete(task.id)}
                      className="data-[state=checked]:bg-success data-[state=checked]:border-success"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium truncate ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </p>
                      <p className="text-sm text-muted-foreground">{task.time}</p>
                    </div>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-8 w-8"
                            onClick={() => setEditingTask(task)}
                          >
                            <Edit2 className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="bg-card">
                          <DialogHeader>
                            <DialogTitle>Edit Task</DialogTitle>
                          </DialogHeader>
                          {editingTask && (
                            <div className="space-y-4 pt-4">
                              <div className="space-y-2">
                                <Label>Task Title</Label>
                                <Input 
                                  value={editingTask.title}
                                  onChange={(e) => setEditingTask({...editingTask, title: e.target.value})}
                                />
                              </div>
                              <div className="space-y-2">
                                <Label>Time</Label>
                                <Input 
                                  value={editingTask.time}
                                  onChange={(e) => setEditingTask({...editingTask, time: e.target.value})}
                                />
                              </div>
                              <Button onClick={updateTask} className="w-full">Save Changes</Button>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Weekly Overview */}
        <Card className="border-[#e0ebff]/20 shadow-lg bg-[#e0ebff]/10">
          <CardHeader>
            <CardTitle className="text-lg">Weekly Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 md:gap-4">
              {weeklyProgress.map(day => (
                <div key={day.day} className="text-center space-y-2">
                  <span className="text-sm font-medium">{day.day}</span>
                  <div className="relative h-24 bg-muted/30 rounded-lg overflow-hidden">
                    <div 
                      className="absolute bottom-0 left-0 right-0 bg-[#e0ebff] transition-all"
                      style={{ height: `${Math.min((day.hours / day.target) * 100, 100)}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-bold">{day.hours}h</span>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground">/{day.target}h</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card className="border-primary/20 shadow-lg">
          <CardHeader>
            <CardTitle>Upcoming Deadlines</CardTitle>
            <CardDescription>Visual comparison of study time vs. required time</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-4 max-w-md">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="high">High</TabsTrigger>
                <TabsTrigger value="medium">Medium</TabsTrigger>
                <TabsTrigger value="low">Low</TabsTrigger>
              </TabsList>
              
              {["all", "high", "medium", "low"].map(priority => (
                <TabsContent key={priority} value={priority} className="space-y-4 mt-6">
                  {upcomingDeadlines
                    .filter(d => priority === "all" || d.priority === priority)
                    .map(deadline => (
                      <div key={deadline.id} className="p-4 rounded-lg border border-primary/20 bg-card hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="font-semibold text-lg">{deadline.title}</h3>
                              <Badge className={getPriorityColor(deadline.priority)}>
                                {deadline.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <BookOpen className="h-4 w-4" />
                                {deadline.subject}
                              </span>
                              <span className="flex items-center gap-1">
                                <Clock className="h-4 w-4" />
                                {deadline.date}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Study Progress</span>
                            <span className={deadline.studyTime >= deadline.requiredTime ? "text-success font-medium" : "text-accent font-medium"}>
                              {deadline.studyTime}h / {deadline.requiredTime}h
                            </span>
                          </div>
                          <Progress 
                            value={(deadline.studyTime / deadline.requiredTime) * 100} 
                            className="h-3"
                          />
                          {deadline.studyTime < deadline.requiredTime && (
                            <div className="flex items-center gap-2 text-sm text-accent mt-2">
                              <AlertCircle className="h-4 w-4" />
                              <span>{(deadline.requiredTime - deadline.studyTime).toFixed(1)}h more needed</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Calendar_Page;