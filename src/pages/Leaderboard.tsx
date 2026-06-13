import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Trophy, Medal, Award, TrendingUp, Gift, Star, Zap, Crown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
const Leaderboard = () => {
  const globalLeaders = [{
    rank: 1,
    name: "Awan Pradhan",
    hours: 47.5,
    xp: 9500,
    streak: 21,
    trend: "+2"
  }, {
    rank: 2,
    name: "Sara Neupane",
    hours: 45.2,
    xp: 9040,
    streak: 18,
    trend: "0"
  }, {
    rank: 3,
    name: "Sandy Ghale",
    hours: 44.8,
    xp: 8960,
    streak: 15,
    trend: "+1"
  }, {
    rank: 4,
    name: "Suyan Thapa",
    hours: 42.3,
    xp: 8460,
    streak: 7,
    trend: "-1",
    isYou: true
  }, {
    rank: 5,
    name: "Bishal Dawanse",
    hours: 41.1,
    xp: 8220,
    streak: 12,
    trend: "+3"
  }];
  const subjectLeaders = [{
    rank: 1,
    name: "Abhi Manandhar",
    subject: "Mathematics",
    score: 9750
  }, {
    rank: 2,
    name: "Misan Pokhrel",
    subject: "Physics",
    score: 9420
  }, {
    rank: 3,
    name: "Sujit Sharma",
    subject: "Chemistry",
    score: 9180
  }];
  const rewards = [{
    position: "1st Place",
    icon: Crown,
    color: "bg-amber-500",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    rewards: [{
      name: "1000 Bonus XP",
      icon: Zap
    }, {
      name: "Exclusive Gold Badge",
      icon: Award
    }, {
      name: "Featured Profile (1 week)",
      icon: Star
    }, {
      name: "Custom Avatar Frame",
      icon: Gift
    }]
  }, {
    position: "2nd Place",
    icon: Medal,
    color: "bg-slate-400",
    bgColor: "bg-slate-400/10",
    borderColor: "border-slate-400/30",
    rewards: [{
      name: "500 Bonus XP",
      icon: Zap
    }, {
      name: "Silver Badge",
      icon: Award
    }, {
      name: "Profile Highlight (3 days)",
      icon: Star
    }]
  }, {
    position: "3rd Place",
    icon: Award,
    color: "bg-orange-500",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/30",
    rewards: [{
      name: "250 Bonus XP",
      icon: Zap
    }, {
      name: "Bronze Badge",
      icon: Award
    }]
  }, {
    position: "Top 10",
    icon: Trophy,
    color: "bg-primary",
    bgColor: "bg-primary/10",
    borderColor: "border-primary/30",
    rewards: [{
      name: "100 Bonus XP",
      icon: Zap
    }, {
      name: "Top Performer Badge",
      icon: Award
    }]
  }];
  return <div className="max-w-5xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Leaderboard</h1>
        <p className="text-muted-foreground">Compete with students worldwide!</p>
      </div>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-8">
      {[{
        rank: 2,
        name: "Sara N.",
        xp: 9040,
        color: "bg-slate-400"
      }, {
        rank: 1,
        name: "Awan P.",
        xp: 9500,
        color: "bg-amber-500"
      }, {
        rank: 3,
        name: "Sandy G.",
        xp: 8960,
        color: "bg-orange-500"
      }].map((leader, idx) => <Card key={idx} className={`p-6 text-center ${leader.rank === 1 ? 'border-accent shadow-lg order-2 md:order-none' : 'order-1 md:order-none'} ${leader.rank === 1 ? 'md:scale-110 md:-mt-4' : ''}`}>
            <div className={`mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full ${leader.color}`}>
              {leader.rank === 1 ? <Trophy className="h-8 w-8 text-white" /> : leader.rank === 2 ? <Medal className="h-7 w-7 text-white" /> : <Award className="h-7 w-7 text-white" />}
            </div>
            <div className="text-4xl font-bold mb-1">#{leader.rank}</div>
            <div className="font-semibold mb-1">{leader.name}</div>
            <div className="text-sm text-muted-foreground">{leader.xp.toLocaleString()} XP</div>
          </Card>)}
      </div>

      <Tabs defaultValue="global" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="global">Global</TabsTrigger>
          <TabsTrigger value="subjects">By Subject</TabsTrigger>
          <TabsTrigger value="groups">Study Groups</TabsTrigger>
          <TabsTrigger value="rewards">Rewards</TabsTrigger>
        </TabsList>

        <TabsContent value="global" className="space-y-3">
          {globalLeaders.map(leader => <Card key={leader.rank} className={`p-4 transition-all hover:shadow-md ${leader.isYou ? 'border-primary bg-primary/5' : ''}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted font-bold text-lg">
                    {leader.rank}
                  </div>
                  
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-[#d0def5] text-primary-foreground">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{leader.name}</p>
                      {leader.isYou && <Badge variant="secondary" className="text-xs">You</Badge>}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{leader.hours}h studied</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        🔥 {leader.streak} day streak
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg text-primary">{leader.xp.toLocaleString()} XP</div>
                  <div className={`flex items-center gap-1 text-sm ${leader.trend.startsWith('+') ? 'text-success' : leader.trend.startsWith('-') ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {leader.trend !== "0" && <TrendingUp className="h-3 w-3" />}
                    {leader.trend}
                  </div>
                </div>
              </div>
            </Card>)}
        </TabsContent>

        <TabsContent value="subjects" className="space-y-3">
          {subjectLeaders.map(leader => <Card key={leader.rank} className="p-4 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-muted font-bold text-lg">
                    {leader.rank}
                  </div>
                  
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-[#d0def5] text-primary-foreground">
                      {leader.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <p className="font-semibold">{leader.name}</p>
                    <p className="text-sm text-muted-foreground">{leader.subject}</p>
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-bold text-lg text-primary">{leader.score.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Subject Score</div>
                </div>
              </div>
            </Card>)}
        </TabsContent>

        <TabsContent value="groups" className="space-y-4">
          <Card className="p-6 text-center">
            <div className="max-w-md mx-auto space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mx-auto">
                <Trophy className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Join a Study Group</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Create or join private study groups to compete with your classmates
                </p>
                <Button className="bg-primary">Create Study Group</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="rewards" className="space-y-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Weekly Leaderboard Rewards</h2>
            <p className="text-muted-foreground">Top performers earn exclusive rewards every week!</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {rewards.map((tier, idx) => <Card key={idx} className={`p-6 ${tier.bgColor} ${tier.borderColor} border-2 hover:shadow-lg transition-all`}>
                <div className="flex items-center gap-4 mb-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${tier.color}`}>
                    <tier.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{tier.position}</h3>
                    <p className="text-sm text-muted-foreground">Weekly Reset: Sundays 12 AM UTC</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {tier.rewards.map((reward, rewardIdx) => <div key={rewardIdx} className="flex items-center gap-3 p-2 rounded-lg bg-background/50">
                      <reward.icon className="h-5 w-5 text-primary" />
                      <span className="font-medium">{reward.name}</span>
                    </div>)}
                </div>
              </Card>)}
          </div>

          <Card className="p-6 bg-primary/10 border-primary/20">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                <Gift className="h-6 w-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg">Your Current Position: #4</h3>
                <p className="text-sm text-muted-foreground">You're 540 XP away from 3rd place! Keep studying to earn Bronze rewards.</p>
              </div>
              <Button className="bg-primary">
                Start Session
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>;
};
export default Leaderboard;
