import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Flame, Target, TrendingUp, Award, Book, Trophy } from "lucide-react";
const Dashboard = () => {
  return <div className="space-y-8 pb-20 md:pb-8">

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">Welcome back, Suyan! </h1>
        <p className="text-muted-foreground">Keep up the great work. You're on a 7-day streak!</p>
      </div>

      {/* Daily Quest Card */}
      <Card className="relative overflow-hidden border-[#e0ebff]/50 bg-[#e0ebff]/10">
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl" />
        <div className="relative p-6">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Target className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-base">Daily Focus Quest</h3>
                <p className="text-xs text-muted-foreground">Complete 3 study sessions today</p>
              </div>
            </div>
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/20 text-accent text-xs font-semibold">
              +250 XP
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold">2 / 3 sessions</span>
            </div>
            <Progress value={66} className="h-1.5" />
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Clock className="h-4 w-4 text-primary" />
            </div>
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Study Time Today</p>
            <p className="text-xl font-bold">3h 24m</p>
            <p className="text-xs text-success">+18% from yesterday</p>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10">
              <Flame className="h-4 w-4 text-accent" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Current Streak</p>
            <p className="text-xl font-bold">7 days</p>
            <p className="text-xs text-muted-foreground">Personal best: 12 days</p>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10">
              <Award className="h-4 w-4 text-success" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Achievements</p>
            <p className="text-xl font-bold">24 / 48</p>
            <p className="text-xs text-muted-foreground">50% unlocked</p>
          </div>
        </Card>

        <Card className="p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Book className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground">Notes Shared</p>
            <p className="text-xl font-bold">156</p>
            <p className="text-xs text-success">Avg rating: 4.7★</p>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Recent Sessions</h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        
        <div className="space-y-2">
          {[{
          subject: "Calculus II",
          duration: "45 min",
          time: "2 hours ago",
          xp: 90
        }, {
          subject: "Data Structures",
          duration: "1h 30m",
          time: "5 hours ago",
          xp: 180
        }, {
          subject: "Physics",
          duration: "50 min",
          time: "Yesterday",
          xp: 100
        }].map((session, idx) => <Card key={idx} className="p-5 hover:bg-secondary/50 transition-colors cursor-pointer">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e0ebff]">
                    <Book className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{session.subject}</p>
                    <p className="text-xs text-muted-foreground">{session.duration} • {session.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold text-accent">+{session.xp} XP</p>
                </div>
              </div>
            </Card>)}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="p-6 bg-[#e0ebff]/10 border-[#e0ebff]/30 transition-all cursor-pointer shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-primary">
              <Clock className="h-7 w-7 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Start Focus Session</h3>
              <p className="text-sm text-muted-foreground">Begin your next study session</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-success/10 to-transparent border-success/30 hover:shadow-md transition-all cursor-pointer">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-success">
              <Trophy className="h-7 w-7 text-success-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Check Leaderboard</h3>
              <p className="text-sm text-muted-foreground">See where you rank today</p>
            </div>
          </div>
        </Card>
      </div>
    </div>;
};
export default Dashboard;