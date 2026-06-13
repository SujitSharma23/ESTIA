import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Settings, Globe, Lock, Trophy, Clock, Flame, Award, Star, BookOpen, Calendar, TrendingUp, Download, Share2, Camera, Save, X, ShoppingBag } from "lucide-react";
import { useShop, getItemById, avatarFrames, profileTitles, badgeItems } from "@/context/ShopContext";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

// Get frame styles for avatar
const getFrameStyles = (frameId: string) => {
  const frame = avatarFrames.find(f => f.id === frameId);
  if (!frame) return {};
  
  if (frame.borderColor === 'transparent') {
    return {
      border: `4px solid transparent`,
      background: `linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1, #96CEB4, #FFEAA7) border-box`,
      boxShadow: frame.hasGlow ? `0 0 20px 2px rgba(255, 107, 107, 0.3)` : 'none',
    };
  }
  
  return {
    border: `${frame.borderWidth} solid ${frame.borderColor}`,
    boxShadow: frame.hasGlow ? `0 0 20px 2px ${frame.glowColor}` : 'none',
  };
};

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { xpBalance, equippedFrame, equippedTitle, equippedBadges } = useShop();
  const [isPublic, setIsPublic] = useState(true);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);

  // Get user initials for avatar fallback
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  // If no user is logged in, show placeholder state
  if (!user) {
    return (
      <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">
        <Card className="p-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
              <Settings className="h-8 w-8 text-muted-foreground" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2">Please Log In</h2>
          <p className="text-muted-foreground mb-4">You need to be logged in to view your profile.</p>
          <Button asChild>
            <a href="/auth">Go to Login</a>
          </Button>
        </Card>
      </div>
    );
  }

  // Profile form state
  const [profileData, setProfileData] = useState({
    name: user.name,
    bio: user.bio || '',
    major: user.major || '',
    year: user.year || '2026',
    university: user.university || '',
    email: user.email,
    timezone: user.timezone || 'EST',
    studyGoal: user.studyGoal || '4'
  });

  // Get equipped title details
  const equippedTitleItem = profileTitles.find(t => t.id === equippedTitle);
  
  // Get equipped badges details
  const equippedBadgesItems = badgeItems.filter(b => equippedBadges.includes(b.id));

  const handleSaveProfile = () => {
    updateProfile(profileData);
    setIsEditDialogOpen(false);
  };

  const achievements = [{
    id: 1,
    name: "Early Bird",
    description: "Study before 8 AM 5 times",
    icon: "🌅",
    unlocked: true,
    progress: 100
  }, {
    id: 2,
    name: "Marathon",
    description: "Complete 3-hour session",
    icon: "🏃",
    unlocked: true,
    progress: 100
  }, {
    id: 3,
    name: "Streak Master",
    description: "Maintain 30-day streak",
    icon: "🔥",
    unlocked: false,
    progress: 23
  }, {
    id: 4,
    name: "Note Star",
    description: "Get 100 5-star ratings",
    icon: "⭐",
    unlocked: true,
    progress: 100
  }, {
    id: 5,
    name: "Team Player",
    description: "Join 3 study groups",
    icon: "👥",
    unlocked: false,
    progress: 66
  }, {
    id: 6,
    name: "Perfect Week",
    description: "Study every day for a week",
    icon: "📅",
    unlocked: true,
    progress: 100
  }];

  const topNotes = [{
    id: 1,
    title: "Calculus II - Integration Techniques",
    subject: "Mathematics",
    rating: 4.9,
    downloads: 342,
    date: "2 weeks ago"
  }, {
    id: 2,
    title: "Data Structures - Binary Trees",
    subject: "Computer Science",
    rating: 4.8,
    downloads: 289,
    date: "1 month ago"
  }, {
    id: 3,
    title: "Organic Chemistry - Reactions",
    subject: "Chemistry",
    rating: 4.7,
    downloads: 215,
    date: "3 weeks ago"
  }];

  const stats = [{
    label: "Total Study Hours",
    value: user.stats.totalStudyHours,
    icon: Clock,
    color: "primary"
  }, {
    label: "Current Streak",
    value: user.stats.currentStreak,
    icon: Flame,
    color: "accent"
  }, {
    label: "Global Rank",
    value: user.stats.globalRank,
    icon: Trophy,
    color: "success"
  }, {
    label: "Notes Uploaded",
    value: user.stats.notesUploaded,
    icon: BookOpen,
    color: "primary"
  }];

  return <div className="max-w-6xl mx-auto space-y-8 pb-20 md:pb-8 pt-5 md:pt-6">

      {/* Profile Header */}
      <Card className="relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-[#e0ebff]" />
        <div className="relative p-6 pt-40">
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="relative">
              <Avatar className="h-32 w-32" style={getFrameStyles(equippedFrame)}>
                <AvatarImage src={user.avatar || "https://images.alphacoders.com/pokemon/grunge-gengar.jpg"} alt={user.name} />
                <AvatarFallback className="bg-[#e0ebff] text-primary-foreground text-3xl font-bold">
                  {getInitials(user.name)}
                </AvatarFallback>
              </Avatar>
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    {equippedTitleItem && equippedTitleItem.prefix && (
                      <span className="text-2xl">{equippedTitleItem.prefix}</span>
                    )}
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    {equippedTitleItem && (
                      <Badge variant="secondary" className="text-sm">
                        {equippedTitleItem.displayName}
                      </Badge>
                    )}
                  </div>
                  <p className="text-muted-foreground">{user.major || 'Add your major'} • Class of {user.year}</p>
                  {equippedBadgesItems.length > 0 && (
                    <div className="flex items-center gap-2 mt-2">
                      {equippedBadgesItems.map((badge) => (
                        <span key={badge.id} className="text-lg" title={badge.name}>
                          {badge.icon}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href="/shops">
                      <ShoppingBag className="mr-2 h-4 w-4" />
                      Shop
                    </a>
                  </Button>
                  <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Settings className="mr-2 h-4 w-4" />
                        Edit Profile
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-xl">Edit Profile</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-6 pt-4">
                      {/* Avatar Section */}
                      <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                          <AvatarImage src={user.avatar || "https://images.alphacoders.com/pokemon/grunge-gengar.jpg"} alt={user.name} />
                          <AvatarFallback className="bg-[#e0ebff] text-primary-foreground text-2xl font-bold">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <Button variant="outline" size="sm">
                            <Camera className="mr-2 h-4 w-4" />
                            Change Avatar
                          </Button>
                          <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB.</p>
                        </div>
                      </div>

                      {/* Personal Info */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Personal Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input 
                              id="name" 
                              value={profileData.name} 
                              onChange={e => setProfileData({
                              ...profileData,
                              name: e.target.value
                            })} 
                          />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                              id="email" 
                              type="email" 
                              value={profileData.email} 
                              onChange={e => setProfileData({
                              ...profileData,
                              email: e.target.value
                            })} 
                              disabled
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="bio">Bio</Label>
                          <Textarea 
                            id="bio" 
                            placeholder="Tell others about yourself..." 
                            value={profileData.bio} 
                            onChange={e => setProfileData({
                            ...profileData,
                            bio: e.target.value
                          })} 
                            className="min-h-[100px]" 
                          />
                        </div>
                      </div>

                      {/* Academic Info */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Academic Information</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="space-y-2">
                            <Label htmlFor="university">University</Label>
                            <Input 
                              id="university" 
                              value={profileData.university} 
                              onChange={e => setProfileData({
                              ...profileData,
                              university: e.target.value
                            })} 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="major">Major</Label>
                            <Input 
                              id="major" 
                              value={profileData.major} 
                              onChange={e => setProfileData({
                              ...profileData,
                              major: e.target.value
                            })} 
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Graduation Year</Label>
                            <Select 
                              value={profileData.year} 
                              onValueChange={value => setProfileData({
                              ...profileData,
                              year: value
                            })}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="2024">2024</SelectItem>
                                <SelectItem value="2025">2025</SelectItem>
                                <SelectItem value="2026">2026</SelectItem>
                                <SelectItem value="2027">2027</SelectItem>
                                <SelectItem value="2028">2028</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>Timezone</Label>
                            <Select 
                              value={profileData.timezone} 
                              onValueChange={value => setProfileData({
                              ...profileData,
                              timezone: value
                            })}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="PST">Pacific (PST)</SelectItem>
                                <SelectItem value="MST">Mountain (MST)</SelectItem>
                                <SelectItem value="CST">Central (CST)</SelectItem>
                                <SelectItem value="EST">Eastern (EST)</SelectItem>
                                <SelectItem value="UTC">UTC</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>

                      {/* Study Preferences */}
                      <div className="space-y-4">
                        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">Study Preferences</h3>
                        <div className="space-y-2">
                          <Label>Daily Study Goal (hours)</Label>
                          <Select 
                            value={profileData.studyGoal} 
                            onValueChange={value => setProfileData({
                            ...profileData,
                            studyGoal: value
                          })}>
                            <SelectTrigger className="w-48">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="2">2 hours</SelectItem>
                              <SelectItem value="3">3 hours</SelectItem>
                              <SelectItem value="4">4 hours</SelectItem>
                              <SelectItem value="5">5 hours</SelectItem>
                              <SelectItem value="6">6 hours</SelectItem>
                              <SelectItem value="8">8 hours</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex justify-end gap-3 pt-4 border-t">
                        <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
                          <X className="mr-2 h-4 w-4" />
                          Cancel
                        </Button>
                        <Button onClick={handleSaveProfile} className="bg-[#e0ebff] text-black hover:bg-blue-200">
                          <Save className="mr-2 h-4 w-4" />
                          Save Changes
                        </Button>
                      </div>
                    </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Privacy Toggle */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isPublic ? <Globe className="h-5 w-5 text-success" /> : <Lock className="h-5 w-5 text-muted-foreground" />}
            <div>
              <h3 className="font-semibold">Profile Visibility</h3>
              <p className="text-sm text-muted-foreground">
                {isPublic ? "Your profile is public and visible to everyone" : "Your profile is private"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Private</span>
            <Switch checked={isPublic} onCheckedChange={setIsPublic} className="[&>button]:shadow-none" />
            <span className="text-sm text-muted-foreground">Public</span>
          </div>
        </div>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => <Card key={idx} className="p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-${stat.color}/10`}>
                <stat.icon className={`h-5 w-5 text-${stat.color}`} />
              </div>
              <TrendingUp className="h-4 w-4 text-success" />
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </Card>)}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="achievements" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="notes">Top Notes</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Achievement Showcase</h2>
              <p className="text-sm text-muted-foreground">24 of 48 unlocked (50%)</p>
            </div>
            <Progress value={50} className="w-32 h-2" />
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map(achievement => <Card key={achievement.id} className={`p-6 transition-all ${achievement.unlocked ? "border-[#e0ebff]/50 bg-[#e0ebff]/10 hover:shadow-md" : "opacity-60 hover:opacity-80"}`}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${achievement.unlocked ? "bg-[#e0ebff]" : "bg-muted"}`}>
                        {achievement.icon}
                      </div>
                      <div>
                        <h3 className="font-bold">{achievement.name}</h3>
                        <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      </div>
                    </div>
                    {achievement.unlocked && <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                        ✓
                      </Badge>}
                  </div>

                  {!achievement.unlocked && <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Progress</span>
                        <span>{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-1.5" />
                    </div>}
                </div>
              </Card>)}
          </div>
        </TabsContent>

        {/* Top Notes Tab */}
        <TabsContent value="notes" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Highest Rated Notes</h2>
              <p className="text-sm text-muted-foreground">Your most appreciated contributions</p>
            </div>
            <Button variant="outline" size="sm">
              <Share2 className="mr-2 h-4 w-4" />
              Share All
            </Button>
          </div>

          <div className="space-y-3">
            {topNotes.map(note => <Card key={note.id} className="p-5 hover:bg-secondary/50 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#e0ebff] flex-shrink-0">
                        <BookOpen className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold mb-1">{note.title}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <Badge variant="secondary">{note.subject}</Badge>
                          <span className="flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
                            {note.rating}
                          </span>
                          <span className="flex items-center gap-1">
                            <Download className="h-3.5 w-3.5" />
                            {note.downloads} downloads
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {note.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
              </Card>)}
          </div>

          <Card className="p-6 bg-muted/50 border-dashed">
            <div className="text-center space-y-3">
              <BookOpen className="h-8 w-8 text-muted-foreground mx-auto" />
              <div>
                <h3 className="font-semibold mb-1">Share More Notes</h3>
                <p className="text-sm text-muted-foreground">
                  Help other students by uploading your study materials
                </p>
              </div>
              <Button className="bg-[#e0ebff] text-black hover:bg-blue-200">Upload Notes</Button>
            </div>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-4">
          <div>
            <h2 className="text-xl font-bold mb-1">Study Activity</h2>
            <p className="text-sm text-muted-foreground">Your recent study sessions and milestones</p>
          </div>

          <div className="space-y-3">
            {[{
            type: "session",
            subject: "Calculus II",
            duration: "2h 15m",
            xp: 270,
            time: "2 hours ago"
          }, {
            type: "achievement",
            name: "Note Star unlocked",
            xp: 500,
            time: "Yesterday"
          }, {
            type: "session",
            subject: "Physics",
            duration: "1h 45m",
            xp: 210,
            time: "Yesterday"
          }, {
            type: "milestone",
            name: "Reached 800 total study hours",
            xp: 1000,
            time: "2 days ago"
          }, {
            type: "session",
            subject: "Data Structures",
            duration: "3h 00m",
            xp: 450,
            time: "3 days ago"
          }].map((activity, idx) => <Card key={idx} className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${activity.type === "achievement" || activity.type === "milestone" ? "bg-[hsl(38_92%_50%)]" : "bg-[#e0ebff]"}`}>
                    {activity.type === "session" && <Clock className="h-5 w-5 text-primary-foreground" />}
                    {activity.type === "achievement" && <Award className="h-5 w-5 text-accent-foreground" />}
                    {activity.type === "milestone" && <Trophy className="h-5 w-5 text-accent-foreground" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">
                      {activity.type === "session" ? activity.subject : activity.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.type === "session" ? `${activity.duration} study session` : ""} • {activity.time}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-accent">+{activity.xp} XP</p>
                  </div>
                </div>
              </Card>)}
          </div>
        </TabsContent>
      </Tabs>
    </div>;
};
export default Profile;

