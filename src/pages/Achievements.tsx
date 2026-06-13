import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Star, Flame, Target, Book, Clock, Award, Crown, Zap, Calendar } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      id: 1,
      title: "Early Bird",
      description: "Complete 5 study sessions before 8 AM",
      icon: Clock,
      progress: 3,
      total: 5,
      unlocked: false,
      rarity: "common",
      points: 50,
    },
    {
      id: 2,
      title: "Focus Master",
      description: "Complete 10 hours of focused study",
      icon: Target,
      progress: 10,
      total: 10,
      unlocked: true,
      rarity: "rare",
      points: 150,
      unlockedDate: "2025-11-10",
    },
    {
      id: 3,
      title: "Knowledge Seeker",
      description: "Study 5 different subjects in one week",
      icon: Book,
      progress: 5,
      total: 5,
      unlocked: true,
      rarity: "epic",
      points: 300,
      unlockedDate: "2025-11-12",
    },
    {
      id: 4,
      title: "Streak Legend",
      description: "Maintain a 30-day study streak",
      icon: Flame,
      progress: 18,
      total: 30,
      unlocked: false,
      rarity: "legendary",
      points: 500,
    },
    {
      id: 5,
      title: "Night Owl",
      description: "Complete 5 study sessions after 10 PM",
      icon: Star,
      progress: 2,
      total: 5,
      unlocked: false,
      rarity: "common",
      points: 50,
    },
    {
      id: 6,
      title: "Speed Reader",
      description: "Complete 20 reading sessions",
      icon: Zap,
      progress: 20,
      total: 20,
      unlocked: true,
      rarity: "rare",
      points: 150,
      unlockedDate: "2025-11-08",
    },
  ];

  const seasonalRewards = [
    {
      id: 1,
      title: "Autumn Scholar",
      description: "Complete 100 hours during autumn season",
      icon: Award,
      season: "Autumn 2025",
      progress: 67,
      total: 100,
      active: true,
      reward: "Golden Leaf Badge",
    },
    {
      id: 2,
      title: "Winter Warrior",
      description: "Study during winter break",
      icon: Crown,
      season: "Winter 2025",
      progress: 0,
      total: 50,
      active: false,
      reward: "Snowflake Crown",
    },
  ];

  const stats = {
    totalPoints: 2450,
    unlockedCount: 3,
    totalCount: 6,
    rank: "Gold Scholar",
    nextRank: "Platinum Scholar",
    pointsToNextRank: 550,
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common": return "bg-muted text-muted-foreground";
      case "rare": return "bg-primary/20 text-primary border-primary/40";
      case "epic": return "bg-accent/20 text-accent border-accent/40";
      case "legendary": return "bg-gradient-to-r from-accent to-primary text-white border-accent";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-4 md:p-8 pt-5 md:pt-6">
      <div className="max-w-7xl mx-auto space-y-6">

        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Achievements
          </h1>
          <p className="text-muted-foreground mt-2">Unlock badges and earn seasonal rewards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-primary/20 shadow-lg bg-gradient-to-br from-primary/10 to-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Points</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Trophy className="h-8 w-8 text-primary" />
                <span className="text-3xl font-bold">{stats.totalPoints}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 shadow-lg bg-gradient-to-br from-accent/10 to-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Unlocked</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Award className="h-8 w-8 text-accent" />
                <span className="text-3xl font-bold">{stats.unlockedCount}/{stats.totalCount}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-success/20 shadow-lg bg-gradient-to-br from-success/10 to-transparent">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Current Rank</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Crown className="h-8 w-8 text-success" />
                <span className="text-xl font-bold">{stats.rank}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-muted-foreground">Next Rank</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm font-medium">{stats.nextRank}</p>
              <Progress value={(stats.totalPoints / (stats.totalPoints + stats.pointsToNextRank)) * 100} className="h-2" />
              <p className="text-xs text-muted-foreground">{stats.pointsToNextRank} points needed</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="all">All Badges</TabsTrigger>
            <TabsTrigger value="unlocked">Unlocked</TabsTrigger>
            <TabsTrigger value="seasonal">Seasonal</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card 
                    key={achievement.id} 
                    className={`border-primary/20 shadow-lg transition-all hover:shadow-xl ${
                      achievement.unlocked ? 'bg-gradient-to-br from-primary/5 to-accent/5' : 'opacity-70'
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className={`p-3 rounded-lg ${achievement.unlocked ? 'bg-primary/20' : 'bg-muted'}`}>
                          <Icon className={`h-8 w-8 ${achievement.unlocked ? 'text-primary' : 'text-muted-foreground'}`} />
                        </div>
                        <Badge className={getRarityColor(achievement.rarity)} variant="outline">
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <CardTitle className="mt-4">{achievement.title}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium">{achievement.progress}/{achievement.total}</span>
                        </div>
                        <Progress 
                          value={(achievement.progress / achievement.total) * 100} 
                          className="h-2"
                        />
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Points</span>
                        <span className="font-bold text-primary">{achievement.points}</span>
                      </div>
                      {achievement.unlocked && achievement.unlockedDate && (
                        <p className="text-xs text-success">Unlocked {achievement.unlockedDate}</p>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="unlocked" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.filter(a => a.unlocked).map(achievement => {
                const Icon = achievement.icon;
                return (
                  <Card 
                    key={achievement.id} 
                    className="border-primary/20 shadow-lg bg-gradient-to-br from-primary/5 to-accent/5"
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="p-3 rounded-lg bg-primary/20">
                          <Icon className="h-8 w-8 text-primary" />
                        </div>
                        <Badge className={getRarityColor(achievement.rarity)} variant="outline">
                          {achievement.rarity}
                        </Badge>
                      </div>
                      <CardTitle className="mt-4">{achievement.title}</CardTitle>
                      <CardDescription>{achievement.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between pt-2 border-t">
                        <span className="text-sm text-muted-foreground">Points</span>
                        <span className="font-bold text-primary">{achievement.points}</span>
                      </div>
                      <p className="text-xs text-success">Unlocked {achievement.unlockedDate}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="seasonal" className="mt-6">
            <div className="space-y-4">
              {seasonalRewards.map(reward => {
                const Icon = reward.icon;
                return (
                  <Card 
                    key={reward.id} 
                    className={`border-accent/20 shadow-lg ${
                      reward.active ? 'bg-gradient-to-r from-accent/10 via-primary/10 to-accent/10' : ''
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className={`p-4 rounded-lg ${reward.active ? 'bg-accent/20' : 'bg-muted'}`}>
                          <Icon className={`h-10 w-10 ${reward.active ? 'text-accent' : 'text-muted-foreground'}`} />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <CardTitle>{reward.title}</CardTitle>
                            {reward.active && <Badge className="bg-accent text-accent-foreground">Active</Badge>}
                          </div>
                          <CardDescription className="text-base">{reward.description}</CardDescription>
                          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>{reward.season}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Season Progress</span>
                          <span className="font-medium">{reward.progress}h / {reward.total}h</span>
                        </div>
                        <Progress 
                          value={(reward.progress / reward.total) * 100} 
                          className="h-3"
                        />
                      </div>
                      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-sm font-medium text-primary">🎁 Reward: {reward.reward}</p>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Achievements;
