import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  Search, 
  Plus, 
  BookOpen, 
  Star, 
  Share2, 
  MoreHorizontal,
  Heart,
  Clock,
  User,
  Filter,
  Edit,
  Trash2,
  Eye,
  Download,
  Calendar
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Note {
  id: number;
  title: string;
  subject: string;
  description: string;
  author: string;
  createdAt: string;
  rating: number;
  downloads: number;
  isFavorite: boolean;
  isShared: boolean;
  tags: string[];
  color: string;
}

const Notes = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  const stats = {
    totalNotes: 178,
    sharedNotes: 112,
    averageRating: 4.8,
    favorites: 35,
  };

  const notes: Note[] = [
    {
      id: 1,
      title: "Calculus II - Integration Techniques",
      subject: "Mathematics",
      description: "Comprehensive notes covering integration by parts, substitution, and partial fractions with examples.",
      author: "Sujit Sharma",
      createdAt: "2025-11-10",
      rating: 4.8,
      downloads: 234,
      isFavorite: true,
      isShared: true,
      tags: ["math", "calculus", "integration"],
      color: "from-blue-500 to-indigo-500",
    },
    {
      id: 2,
      title: "Data Structures - Binary Trees",
      subject: "Computer Science",
      description: "Detailed explanation of binary tree operations including traversal, insertion, and deletion.",
      author: "Abhi Manandhar",
      createdAt: "2025-11-08",
      rating: 4.9,
      downloads: 567,
      isFavorite: true,
      isShared: true,
      tags: ["programming", "data-structures", "trees"],
      color: "from-green-500 to-emerald-500",
    },
    {
      id: 3,
      title: "Physics - Newton's Laws",
      subject: "Physics",
      description: "Complete guide to Newton's three laws of motion with real-world applications and problems.",
      author: "Misan Pokhrel",
      createdAt: "2025-11-12",
      rating: 4.5,
      downloads: 189,
      isFavorite: false,
      isShared: true,
      tags: ["physics", "mechanics", "forces"],
      color: "from-purple-500 to-violet-500",
    },
    {
      id: 4,
      title: "Organic Chemistry - Functional Groups",
      subject: "Chemistry",
      description: "Overview of major functional groups, their properties, and reactions in organic compounds.",
      author: "Rihan Buda",
      createdAt: "2025-11-05",
      rating: 4.6,
      downloads: 145,
      isFavorite: false,
      isShared: false,
      tags: ["chemistry", "organic", "functional-groups"],
      color: "from-orange-500 to-amber-500",
    },
    {
      id: 5,
      title: "Linear Algebra - Matrix Operations",
      subject: "Mathematics",
      description: "Notes on matrix multiplication, determinants, eigenvalues, and eigenvectors.",
      author: "Sujit Sharma",
      createdAt: "2025-11-14",
      rating: 4.7,
      downloads: 312,
      isFavorite: true,
      isShared: true,
      tags: ["math", "linear-algebra", "matrices"],
      color: "from-cyan-500 to-teal-500",
    },
    {
      id: 6,
      title: "World History - Renaissance Era",
      subject: "History",
      description: "Key events, figures, and cultural developments during the European Renaissance period.",
      author: "Abhi Manandhar",
      createdAt: "2025-11-01",
      rating: 4.4,
      downloads: 98,
      isFavorite: false,
      isShared: true,
      tags: ["history", "renaissance", "europe"],
      color: "from-rose-500 to-pink-500",
    },
    {
      id: 7,
      title: "English Literature - Shakespeare Sonnets",
      subject: "English",
      description: "Analysis of famous Shakespeare sonnets including themes, imagery, and literary devices.",
      author: "Misan Pokhrel",
      createdAt: "2025-11-15",
      rating: 4.9,
      downloads: 276,
      isFavorite: true,
      isShared: true,
      tags: ["english", "literature", "shakespeare"],
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: 8,
      title: "Nepali Grammar - Sandhi Rules",
      subject: "Nepali",
      description: "Comprehensive guide to Nepali grammar rules including sandhi (word joining) examples.",
      author: "Rihan Buda",
      createdAt: "2025-11-16",
      rating: 4.6,
      downloads: 89,
      isFavorite: false,
      isShared: true,
      tags: ["nepali", "grammar", "sandhi"],
      color: "from-red-500 to-rose-500",
    },
    {
      id: 9,
      title: "Biology - Cell Structure & Functions",
      subject: "Biology",
      description: "Detailed notes on cell organelles, their functions, and cellular processes.",
      author: "Sujit Sharma",
      createdAt: "2025-11-17",
      rating: 4.7,
      downloads: 198,
      isFavorite: true,
      isShared: true,
      tags: ["biology", "cells", "organelles"],
      color: "from-green-500 to-emerald-600",
    },
    {
      id: 10,
      title: "Economics - Supply & Demand",
      subject: "Economics",
      description: "Understanding market equilibrium, elasticity, and how supply and demand interact.",
      author: "Abhi Manandhar",
      createdAt: "2025-11-18",
      rating: 4.5,
      downloads: 156,
      isFavorite: false,
      isShared: true,
      tags: ["economics", "markets", "microeconomics"],
      color: "from-amber-500 to-yellow-600",
    },
    {
      id: 11,
      title: "JavaScript - Async/Await Patterns",
      subject: "Computer Science",
      description: "Modern JavaScript asynchronous programming patterns with practical examples.",
      author: "Misan Pokhrel",
      createdAt: "2025-11-19",
      rating: 4.8,
      downloads: 342,
      isFavorite: true,
      isShared: true,
      tags: ["javascript", "async", "programming"],
      color: "from-yellow-500 to-amber-500",
    },
    {
      id: 12,
      title: "Geography - Nepal's Physical Features",
      subject: "Geography",
      description: "Overview of Nepal's mountains, rivers, climate zones, and geographical regions.",
      author: "Rihan Buda",
      createdAt: "2025-11-20",
      rating: 4.6,
      downloads: 134,
      isFavorite: false,
      isShared: true,
      tags: ["geography", "nepal", "mountains"],
      color: "from-teal-500 to-cyan-500",
    },
    {
      id: 13,
      title: "Psychology - Cognitive Development",
      subject: "Psychology",
      description: "Piaget's stages of cognitive development with real-world examples and applications.",
      author: "Sujit Sharma",
      createdAt: "2025-11-21",
      rating: 4.4,
      downloads: 112,
      isFavorite: false,
      isShared: true,
      tags: ["psychology", "development", "piaget"],
      color: "from-indigo-500 to-violet-500",
    },
    {
      id: 14,
      title: "Statistics - Probability Distribution",
      subject: "Mathematics",
      description: "Normal distribution, binomial distribution, and probability calculations.",
      author: "Abhi Manandhar",
      createdAt: "2025-11-22",
      rating: 4.7,
      downloads: 267,
      isFavorite: true,
      isShared: true,
      tags: ["statistics", "probability", "math"],
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 15,
      title: "Political Science - Nepal's Constitution",
      subject: "Political Science",
      description: "Key features of Nepal's constitution, federal structure, and governance system.",
      author: "Misan Pokhrel",
      createdAt: "2025-11-23",
      rating: 4.3,
      downloads: 87,
      isFavorite: false,
      isShared: true,
      tags: ["politics", "constitution", "nepal"],
      color: "from-slate-500 to-gray-600",
    },
    {
      id: 16,
      title: "Accounting - Balance Sheet Basics",
      subject: "Accounting",
      description: "Understanding assets, liabilities, and equity in financial statements.",
      author: "Rihan Buda",
      createdAt: "2025-11-24",
      rating: 4.5,
      downloads: 145,
      isFavorite: false,
      isShared: true,
      tags: ["accounting", "finance", "business"],
      color: "from-emerald-500 to-teal-500",
    },
    {
      id: 17,
      title: "Sociology - Social Stratification",
      subject: "Sociology",
      description: "Understanding social class, caste systems, and inequality in society.",
      author: "Sujit Sharma",
      createdAt: "2025-11-25",
      rating: 4.4,
      downloads: 98,
      isFavorite: false,
      isShared: true,
      tags: ["sociology", "class", "inequality"],
      color: "from-stone-500 to-warm-gray-500",
    },
    {
      id: 18,
      title: "Art & Culture - Nepali Traditional Arts",
      subject: "Arts",
      description: "Exploring Newari art, thangka painting, and traditional Nepali craftsmanship.",
      author: "Abhi Manandhar",
      createdAt: "2025-11-26",
      rating: 4.8,
      downloads: 123,
      isFavorite: true,
      isShared: true,
      tags: ["art", "culture", "nepal", "traditional"],
      color: "from-orange-500 to-red-500",
    },
  ];

  const filteredNotes = notes.filter((note) => {
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    switch (activeTab) {
      case "my-notes":
        return matchesSearch && note.author === "Suyan" && !note.isShared;
      case "shared":
        return matchesSearch && note.isShared;
      case "favorites":
        return matchesSearch && note.isFavorite;
      default:
        return matchesSearch;
    }
  });

  const getSubjectColor = (subject: string) => {
    const colors: Record<string, string> = {
      Mathematics: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
      "Computer Science": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300",
      Physics: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
      Chemistry: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
      Biology: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      English: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
      Nepali: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
      History: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
      Geography: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300",
      Economics: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
      Psychology: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300",
      "Political Science": "bg-slate-100 text-slate-700 dark:bg-slate-900/30 dark:text-slate-300",
      Accounting: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
      Sociology: "bg-stone-100 text-stone-700 dark:bg-stone-900/30 dark:text-stone-300",
      Arts: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300",
    };
    return colors[subject] || "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-300";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 p-4 md:p-8 pt-5 md:pt-6 pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Notes Library
            </h1>
            <p className="text-muted-foreground mt-2">
              Organize, share, and discover study notes
            </p>
          </div>
          <Button className="gap-2 bg-gradient-primary hover:opacity-90 transition-opacity">
            <Plus className="h-4 w-4" />
            Create Note
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Card className="border-primary/20 shadow-lg bg-gradient-to-br from-primary/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.totalNotes}</p>
                  <p className="text-xs text-muted-foreground">Total Notes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 shadow-lg bg-gradient-to-br from-accent/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20">
                  <Share2 className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.sharedNotes}</p>
                  <p className="text-xs text-muted-foreground">Shared Notes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-success/20 shadow-lg bg-gradient-to-br from-success/10 to-transparent">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/20">
                  <Star className="h-5 w-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.averageRating}</p>
                  <p className="text-xs text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Heart className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{stats.favorites}</p>
                  <p className="text-xs text-muted-foreground">Favorites</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search notes by title, subject, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Filter className="h-4 w-4" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-card border-border">
              <DropdownMenuItem>All Subjects</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Mathematics</DropdownMenuItem>
              <DropdownMenuItem>Computer Science</DropdownMenuItem>
              <DropdownMenuItem>Physics</DropdownMenuItem>
              <DropdownMenuItem>Chemistry</DropdownMenuItem>
              <DropdownMenuItem>Biology</DropdownMenuItem>
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Nepali</DropdownMenuItem>
              <DropdownMenuItem>History</DropdownMenuItem>
              <DropdownMenuItem>Geography</DropdownMenuItem>
              <DropdownMenuItem>Economics</DropdownMenuItem>
              <DropdownMenuItem>Psychology</DropdownMenuItem>
              <DropdownMenuItem>Political Science</DropdownMenuItem>
              <DropdownMenuItem>Accounting</DropdownMenuItem>
              <DropdownMenuItem>Sociology</DropdownMenuItem>
              <DropdownMenuItem>Arts</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 max-w-md">
            <TabsTrigger value="all">All Notes</TabsTrigger>
            <TabsTrigger value="my-notes">My Notes</TabsTrigger>
            <TabsTrigger value="shared">Shared</TabsTrigger>
            <TabsTrigger value="favorites">Favorites</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            {filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredNotes.map((note) => (
                  <Card
                    key={note.id}
                    onClick={() => setSelectedNote(note)}
                    className="group border-primary/20 shadow-lg hover:shadow-xl transition-all cursor-pointer bg-gradient-to-br from-card to-primary/5"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${note.color}`} />
                          <Badge className={getSubjectColor(note.subject)} variant="secondary">
                            {note.subject}
                          </Badge>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-48 bg-card border-border">
                            <DropdownMenuItem className="gap-2">
                              <Edit className="h-4 w-4" />
                              Edit Note
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Eye className="h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Share2 className="h-4 w-4" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 text-destructive">
                              <Trash2 className="h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      <CardTitle className="text-lg mt-3 line-clamp-1">{note.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{note.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {note.tags.slice(0, 3).map((tag) => (
                          <Badge
                            key={tag}
                            variant="outline"
                            className="text-xs border-primary/30 text-primary"
                          >
                            #{tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          <span className="font-medium">{note.author}</span>
                        </span>
                        <div className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{note.createdAt}</span>
                        </div>
                      </div>

                      {/* Stats & Actions */}
                      <div className="flex items-center justify-between pt-3 border-t">
                        <div className="flex items-center gap-3">
                          {note.isShared && (
                            <div className="flex items-center gap-1 text-amber-500">
                              <Star className="h-4 w-4 fill-current" />
                              <span className="font-semibold">{note.rating}</span>
                            </div>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {note.downloads} downloads
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className={`h-8 w-8 ${note.isFavorite ? "text-red-500" : "text-muted-foreground"}`}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Heart className={`h-4 w-4 ${note.isFavorite ? "fill-current" : ""}`} />
                          </Button>
                          {note.isShared && (
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={(e) => e.stopPropagation()}>
                              <Share2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                    <BookOpen className="h-8 w-8 text-muted-foreground" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">No notes found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery
                    ? `No notes match "${searchQuery}"`
                    : "You haven't created any notes yet"}
                </p>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Create Your First Note
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Note Details Dialog */}
        <Dialog open={!!selectedNote} onOpenChange={() => setSelectedNote(null)}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-xl">{selectedNote?.title}</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                Note Details
              </DialogDescription>
            </DialogHeader>
            
            {selectedNote && (
              <div className="space-y-4">
                {/* Subject Badge */}
                <div className="flex items-center gap-2">
                  <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${selectedNote.color}`} />
                  <Badge className={getSubjectColor(selectedNote.subject)} variant="secondary">
                    {selectedNote.subject}
                  </Badge>
                  {selectedNote.isShared && (
                    <div className="flex items-center gap-1 text-amber-500 ml-2">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="font-semibold">{selectedNote.rating}</span>
                    </div>
                  )}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {selectedNote.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedNote.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs border-primary/30 text-primary"
                    >
                      #{tag}
                    </Badge>
                  ))}
                </div>

                {/* Meta Info */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Author</p>
                      <p className="text-sm font-medium">{selectedNote.author}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Created</p>
                      <p className="text-sm font-medium">{selectedNote.createdAt}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Download className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Downloads</p>
                      <p className="text-sm font-medium">{selectedNote.downloads}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className={`h-4 w-4 ${selectedNote.isFavorite ? "text-red-500 fill-current" : "text-muted-foreground"}`} />
                    <div>
                      <p className="text-xs text-muted-foreground">Favorite</p>
                      <p className="text-sm font-medium">{selectedNote.isFavorite ? "Yes" : "No"}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button className="flex-1 gap-2">
                    <Download className="h-4 w-4" />
                    Download
                  </Button>
                  <Button variant="outline" className="flex-1 gap-2">
                    <Share2 className="h-4 w-4" />
                    Share
                  </Button>
                  <Button variant="outline" className="gap-2">
                    <Heart className={`h-4 w-4 ${selectedNote.isFavorite ? "fill-current text-red-500" : ""}`} />
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Notes;

