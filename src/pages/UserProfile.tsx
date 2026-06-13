import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  Trophy, Clock, Flame, Award, Star, BookOpen, Calendar, 
  TrendingUp, Download, MessageSquare, UserPlus, UserCheck, 
  ArrowLeft, ExternalLink, User
} from "lucide-react";
import { getUserByUsername, getUserById, UserProfile } from "@/data/users";
import { profileTitles, badgeItems } from "@/context/ShopContext";

const getFrameStyles = () => ({
  border: `4px solid #3B82F6`,
  boxShadow: `0 0 20px 2px rgba(59, 130, 246, 0.5)`,
});

const UserProfile = () => {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      let foundUser = getUserByUsername(userId);
      if (!foundUser) foundUser = getUserById(userId);
      setUser(foundUser || null);
      setLoading(false);
    }
  }, [userId]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">
        <div className="animate-pulse">
          <div className="h-32 bg-muted rounded-lg mb-4"></div>
          <div className="h-24 bg-muted rounded-lg"></div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">
        <Card className="p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <User className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2">User Not Found</h2>
          <p className="text-muted-foreground mb-4">The user "{userId}" could not be found.</p>
          <Button asChild><Link to="/notes">Back to Notes</Link></Button>
        </Card>
      </div>
    );
  }

  const equippedTitleItem = profileTitles.find(t => t.id === user.equippedTitle);
  const equippedBadgesItems = badgeItems.filter(b => user.equippedBadges.includes(b.id));
  const unlockedAchievements = user.achievements.filter(a => a.unlocked).length;
  const totalAchievements = user.achievements.length;
  const achievementProgress = Math.round((unlockedAchievements / totalAchievements) * 100);

  const stats = [
    { label: "Total Study Hours", value: user.stats.totalStudyHours, icon: Clock },
    { label: "Current Streak", value: user.stats.currentStreak, icon: Flame },
    { label: "Global Rank", value: user.stats.globalRank, icon: Trophy },
    { label: "Notes Uploaded", value: user.stats.notesUploaded, icon: BookOpen },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">
      <Button variant="ghost" size="sm" asChild className="mb-2">
        <Link to="/notes"><ArrowLeft className="mr-2 h-4 w-4" />Back to Notes</Link>
      </Button>

      <Card className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20" />
        <div className="relative p-6 pt-40">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32" style={getFrameStyles()}>
                <AvatarImage src={user.avatar} alt={user.name} />
                <AvatarFallback className="bg-primary/20 text-primary-foreground text-3xl font-bold">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              {user.isVerified && (
                <div className="absolute -bottom-1 -right-1 bg-primary text-primary-foreground rounded-full p-1">
                  <UserCheck className="h-4 w-4" />
                </div>
              )}
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {equippedTitleItem?.prefix && <span className="text-2xl">{equippedTitleItem.prefix}</span>}
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    {equippedTitleItem && <Badge variant="secondary" className="text-sm">{equippedTitleItem.displayName}</Badge>}
                  </div>
                  <p className="text-muted-foreground">@{user.username}</p>
                  <p className="text-muted-foreground">{user.major} • Class of {user.year}</p>
                  {equippedBadgesItems.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      {equippedBadgesItems.map((badge) => (
                        <span key={badge.id} className="text-lg" title={badge.name}>{badge.icon}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant={isFollowing ? "outline" : "default"} size="sm" onClick={() => setIsFollowing(!isFollowing)}>
                    {isFollowing ? <><UserCheck className="mr-2 h-4 w-4" />Following</> : <><UserPlus className="mr-2 h-4 w-4" />Follow</>}
                  </Button>
                  <Button variant="outline" size="sm"><MessageSquare className="mr-2 h-4 w-4" />Message</Button>
                </div>
              </div>

              {user.bio && <p className="text-sm text-muted-foreground mb-4 max-w-2xl">{user.bio}</p>}

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                  <Trophy className="h-4 w-4 text-accent" />
                  <span className="font-semibold text-accent">{user.stats.xp.toLocaleString()} XP</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <Award className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-primary">{user.stats.achievements} Achievements</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-muted-foreground font-semibold">{user.followers.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground">Followers</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-sm text-muted-foreground font-semibold">{user.following.toLocaleString()}</span>
                  <span className="text-sm text-muted-foreground">Following</span>
                </div>
                {user.isVerified && <Badge variant="secondary" className="bg-success/10 text-success border-success/20">✓ Verified Student</Badge>}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <Card key={idx} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <TrendingUp className="h-4 w-4 text-success" />
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="achievements" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="notes">Notes</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="achievements" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Achievements</h2>
              <p className="text-sm text-muted-foreground">{unlockedAchievements} of {totalAchievements} unlocked ({achievementProgress}%)</p>
            </div>
            <Progress value={achievementProgress} className="w-32 h-2" />
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {user.achievements.map((achievement) => (
              <Card key={achievement.id} className={`p-6 transition-all ${achievement.unlocked ? "border-primary/20 bg-gradient-to-br from-primary/5 to-transparent hover:shadow-md" : "opacity-60 hover:opacity-80"}`}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${achievement.unlocked ? "bg-primary/10" : "bg-muted"}`}>
                        {achievement.icon}
                      </div>
                      <div>
                        <h3 className="font-bold">{achievement.name}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                    {achievement.unlocked && <Badge variant="secondary" className="bg-success/10 text-success border-success/20">✓</Badge>}
                  </div>
                  {!achievement.unlocked && (
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span><span>{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-1.5" />
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="notes" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Shared Notes</h2>
              <p className="text-sm text-muted-foreground">Highest rated contributions</p>
            </div>
            <Button variant="outline" size="sm"><ExternalLink className="mr-2 h-4 w-4" />View All Notes</Button>
          </div>
          <div className="space-y-3">
            {user.topNotes.map((note) => (
              <Card key={note.id} className="p-5 hover:bg-secondary/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{note.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <Badge variant="secondary">{note.subject}</Badge>
                          <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-accent text-accent" />{note.rating}</span>
                          <span className="flex items-center gap-1"><Download className="h-3.5 w-3.5" />{note.downloads}</span>
                          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{note.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">View</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Recent Activity</h2>
            <p className="text-sm text-muted-foreground">Latest study sessions and milestones</p>
          </div>
          <div className="space-y-3">
            {user.recentActivity.map((activity, idx) => (
              <Card key={idx} className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${activity.type === "achievement" || activity.type === "milestone" ? "bg-accent/20" : "bg-primary/10"}`}>
                    {activity.type === "session" && <Clock className="h-5 w-5 text-primary" />}
                    {activity.type === "achievement" && <Award className="h-5 w-5 text-accent" />}
                    {activity.type === "milestone" && <Trophy className="h-5 w-5 text-accent" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{activity.type === "session" ? activity.subject : activity.name}</p>
                    <p className="text-sm text-muted-foreground">{activity.type === "session" ? `${activity.duration} study session` : ""} • {activity.time}</p>
                  </div>
                  <div className="text-right"><p className="font-semibold text-accent">+{activity.xp} XP</p></div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserProfile;

