import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Pause, Square, Music, Volume2, Settings, ChevronDown, ChevronUp, Maximize2, Image, Minimize2, Search, X, StickyNote } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const backgrounds = [
  { id: "default", name: "Default" },
  { id: "forest", name: "Forest", gradient: "bg-emerald-100" },
  { id: "ocean", name: "Ocean", gradient: "bg-blue-100" },
  { id: "sunset", name: "Sunset", gradient: "bg-orange-100" },
  { id: "night", name: "Night Sky", gradient: "bg-indigo-100" },
  { id: "aurora", name: "Aurora", gradient: "bg-teal-100" }
];

// Dictionary component - small and compact
const DictionaryWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dictQuery, setDictQuery] = useState("");
  const [dictResult, setDictResult] = useState<any>(null);
  const [dictLoading, setDictLoading] = useState(false);
  const [dictError, setDictError] = useState<string | null>(null);

  const searchDictionary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictQuery.trim()) return;
    
    setDictLoading(true);
    setDictError(null);
    
    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${dictQuery.trim()}`);
      if (!response.ok) {
        throw new Error("Word not found");
      }
      const data = await response.json();
      setDictResult(data);
    } catch (err) {
      setDictError("Word not found. Please try another word.");
      setDictResult(null);
    } finally {
      setDictLoading(false);
    }
  };

  const clearDictionary = () => {
    setDictQuery("");
    setDictResult(null);
    setDictError(null);
  };

  return (
    <div className="fixed right-4 bottom-4 z-10">
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 w-10 rounded-full transition-all ${isOpen ? 'bg-primary text-primary-foreground' : 'bg-card/80 hover:bg-card'}`}
      >
        <Search className="h-5 w-5" />
      </Button>

      {/* Dictionary Card - appears when open */}
      {isOpen && (
        <Card className="w-56 bg-card/90 backdrop-blur-sm border-primary/20 p-3 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-sm flex items-center gap-1">
              <Search className="h-3 w-3" />
              Dictionary
            </h3>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setIsOpen(false)}>
              <X className="h-3 w-3" />
            </Button>
          </div>
          
          {!dictResult && !dictError && !dictLoading && (
            <form onSubmit={searchDictionary} className="space-y-2">
              <Input
                placeholder="Type a word..."
                value={dictQuery}
                onChange={(e) => setDictQuery(e.target.value)}
                className="bg-background/50 h-8 text-sm"
              />
              <Button 
                type="submit" 
                className="w-full bg-black text-white hover:opacity-90 h-8 text-xs"
                disabled={dictLoading || !dictQuery.trim()}
              >
                Search
              </Button>
            </form>
          )}
          
          {dictLoading && (
            <div className="text-center py-4">
              <div className="animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
            </div>
          )}
          
          {dictError && (
            <div className="text-center py-2">
              <p className="text-red-500 text-xs mb-2">{dictError}</p>
              <Button onClick={clearDictionary} variant="outline" className="w-full h-7 text-xs">
                <X className="h-3 w-3 mr-1" />
                Clear
              </Button>
            </div>
          )}
          
          {dictResult && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-lg font-bold text-black">{dictResult[0]?.word}</h4>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={clearDictionary}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
              {dictResult[0]?.phonetic && (
                <p className="text-xs text-muted-foreground italic">{dictResult[0].phonetic}</p>
              )}
              
              {dictResult[0]?.meanings?.slice(0, 1).map((meaning: any, idx: number) => (
                <div key={idx} className="border-t border-border pt-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                    {meaning.partOfSpeech}
                  </span>
                  {meaning.definitions.slice(0, 1).map((def: any, defIdx: number) => (
                    <p key={defIdx} className="text-xs mt-1">
                      {def.definition}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
};

// Sticky Notes Widget - small and compact, fixed on the left side
const StickyNotesWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState(() => localStorage.getItem("focusTimerNote") || "");

  const handleNoteChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    setNote(newValue);
    localStorage.setItem("focusTimerNote", newValue);
  };

  const clearNote = () => {
    setNote("");
    localStorage.removeItem("focusTimerNote");
  };

  return (
    <div className="fixed left-4 top-[5rem] z-10">
      {/* Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 w-10 rounded-full transition-all ${isOpen ? 'bg-primary text-primary-foreground' : 'bg-card/80 hover:bg-card'}`}
      >
        <StickyNote className="h-5 w-5" />
      </Button>

      {/* Note Card - appears when open */}
      {isOpen && (
        <Card className="w-64 bg-yellow-50/95 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-700/50 p-3 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-sm flex items-center gap-1 text-yellow-700 dark:text-yellow-400">
              <StickyNote className="h-3 w-3" />
              Quick Notes
            </h3>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0" onClick={() => setIsOpen(false)}>
              <X className="h-3 w-3" />
            </Button>
          </div>
          
          <textarea
            value={note}
            onChange={handleNoteChange}
            placeholder="Type your notes here..."
            className="w-full h-32 p-2 text-sm bg-white/70 dark:bg-black/30 border border-yellow-200 dark:border-yellow-700/50 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400/50"
          />
          
          {note && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearNote}
              className="w-full mt-2 h-7 text-xs border-yellow-300 text-yellow-700 hover:bg-yellow-100"
            >
              Clear
            </Button>
          )}
        </Card>
      )}
    </div>
  );
};

const FocusTimer = () => {
  const [sessionName, setSessionName] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [duration, setDuration] = useState(25);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedBackground, setSelectedBackground] = useState("default");
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sessionMode, setSessionMode] = useState<'focus' | 'short-break' | 'long-break'>('focus');

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalSeconds = duration * 60;
  const progress = (totalSeconds - timeLeft) / totalSeconds * 100;
  const earnedXP = Math.floor((totalSeconds - timeLeft) / 60 * (Math.random() * (3 - 2) + 2));
  const currentBg = backgrounds.find(b => b.id === selectedBackground) || backgrounds[0];

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft]);

  const handleDurationChange = (value: string) => {
    const newDuration = parseInt(value);
    setDuration(newDuration);
    if (!isRunning) {
      setTimeLeft(newDuration * 60);
    }
  };

  const handleStop = () => {
    setIsRunning(false);
    setTimeLeft(duration * 60);
  };

  const toggleSound = (sound: string) => {
    setActiveSound(activeSound === sound ? null : sound);
  };

  const switchSessionMode = (mode: 'focus' | 'short-break' | 'long-break') => {
    setSessionMode(mode);
    setIsRunning(false);
    const newDuration = mode === 'focus' ? 25 : mode === 'short-break' ? 5 : 10;
    setDuration(newDuration);
    setTimeLeft(newDuration * 60);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  // Fullscreen mode - only timer, start and reset button (rendered via Portal outside Layout)
  if (isFullscreen) {
    return createPortal(
      <div className={`fixed inset-0 z-[9999] ${currentBg.gradient} transition-all duration-700 flex flex-col items-center justify-center`}>
        {/* Large Timer Circle */}
        <div className="relative mb-12">
          <svg className="transform -rotate-90 w-80 h-80 md:w-96 md:h-96">
            <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="6" fill="none" className="text-muted/30" />
            <circle cx="50%" cy="50%" r="45%" stroke="url(#timerGradient)" strokeWidth="8" fill="none" strokeDasharray={`${progress * 2.83} 283`} strokeLinecap="round" className="transition-all duration-1000" />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="hsl(243 75% 59%)" />
                <stop offset="100%" stopColor="hsl(250 85% 70%)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-7xl md:text-9xl font-bold tabular-nums tracking-tight">
                {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>

        {/* Timer Controls */}
        <div className="flex items-center justify-center gap-6">
          <Button size="lg" className="h-20 px-14 text-xl bg-[#e0ebff] text-black transition-all rounded-3xl shadow-md hover:bg-[#e0ebff]" onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? (
              <>
                <Pause className="mr-3 h-8 w-8" />
                Pause
              </>
            ) : (
              <>
                <Play className="mr-3 h-8 w-8" />
                Start
              </>
            )}
          </Button>
          <Button size="lg" variant="outline" className="h-20 px-10 text-xl border-primary/30 hover:bg-primary/10 rounded-3xl shadow-md" onClick={handleStop}>
            <Square className="mr-3 h-6 w-6" />
            Reset
          </Button>
        </div>

        {/* Exit Fullscreen Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFullscreen}
          className="absolute bottom-8 right-8 opacity-50 hover:opacity-100"
        >
          <Minimize2 className="h-5 w-5" />
        </Button>
      </div>,
      document.body
    );
  }

  return (
    <div className={`min-h-screen ${currentBg.gradient} transition-all duration-700 relative`}>
      {/* Sticky Notes Widget - Fixed on the left side */}
      <StickyNotesWidget />
      
      {/* Dictionary Widget - Fixed on the right side */}
      <DictionaryWidget />

      <div className="max-w-4xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] pb-20 md:pb-8">
        
        {/* Background Selector - Top Right */}
        <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="opacity-70 hover:opacity-100"
          >
            <Maximize2 className="h-4 w-4" />
          </Button>
          <Select value={selectedBackground} onValueChange={setSelectedBackground}>
            <SelectTrigger className="w-40 bg-card/80 backdrop-blur-sm border-primary/20">
              <Image className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Background" />
            </SelectTrigger>
            <SelectContent className="bg-card border-primary/20">
              {backgrounds.map(bg => (
                <SelectItem key={bg.id} value={bg.id}>
                  {bg.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Main Timer - Centered */}
        <div className="flex flex-col items-center justify-center w-full max-w-lg">
          {/* Session Name Display */}
          {sessionName && (
            <div className="mb-6 text-center">
              <p className="text-lg font-medium text-muted-foreground">{sessionName}</p>
            </div>
          )}

          {/* Focus Mode Indicator */}
          <div className="mb-6 flex items-center justify-center gap-2">
            <Button
              size="default"
              variant={sessionMode === 'focus' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'focus' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('focus')}
            >
              pomodoro
            </Button>
            <Button
              size="default"
              variant={sessionMode === 'short-break' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'short-break' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('short-break')}
            >
              short break
            </Button>
            <Button
              size="default"
              variant={sessionMode === 'long-break' ? 'default' : 'ghost'}
              className={`rounded-full px-6 h-10 w-28 ${sessionMode === 'long-break' ? 'bg-black text-white hover:bg-black hover:text-white' : 'bg-transparent text-black border border-[#e0ebff] hover:bg-transparent hover:text-black'}`}
              onClick={() => switchSessionMode('long-break')}
            >
              long break
            </Button>
          </div>

          {/* Large Timer Circle */}
          <div className="relative mb-6">
            <svg className="transform -rotate-90 w-80 h-80 md:w-96 md:h-96">
              <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="6" fill="none" className="text-muted/30" />
              <circle cx="50%" cy="50%" r="45%" stroke="url(#timerGradient)" strokeWidth="8" fill="none" strokeDasharray={`${progress * 2.83} 283`} strokeLinecap="round" className="transition-all duration-1000" />
              <defs>
                <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(243 75% 59%)" />
                  <stop offset="100%" stopColor="hsl(250 85% 70%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl md:text-8xl font-bold tabular-nums tracking-tight">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </div>
                <div className="text-muted-foreground mt-2">
                  {sessionMode === 'focus' ? `${duration} min focus session` : sessionMode === 'short-break' ? '5 min short break' : '10 min long break'}
                </div>
              </div>
            </div>
          </div>

          {/* Timer Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <Button size="lg" className="h-16 px-10 text-lg bg-[#e0ebff] text-black transition-all rounded-3xl shadow-md hover:bg-[#e0ebff]" onClick={() => setIsRunning(!isRunning)}>
              {isRunning ? (
                <>
                  <Pause className="mr-2 h-6 w-6" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="mr-2 h-6 w-6" />
                  Start
                </>
              )}
            </Button>
            <Button size="lg" variant="outline" className="h-16 px-8 text-lg border-primary/30 hover:bg-primary/10 rounded-3xl shadow-md" onClick={handleStop}>
              <Square className="mr-2 h-5 w-5" />
              Reset
            </Button>
          </div>

          {/* XP Earned */}
          <div className="flex items-center gap-6 px-6 py-4 bg-card/60 backdrop-blur-sm border border-primary/20 rounded-3xl">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Session XP</p>
              <p className="text-2xl font-bold text-accent">+{earnedXP}</p>
            </div>
            <div className="w-px h-10 bg-border" />
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Daily Goal</p>
              <p className="text-2xl font-bold text-success">85%</p>
            </div>
          </div>
        </div>

        {/* Collapsible Settings Panel */}
        <div className="w-full max-w-2xl mt-6">
          <Collapsible open={settingsOpen} onOpenChange={setSettingsOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="h-16 px-8 text-lg border-primary/30 hover:bg-primary/10 w-full">
                <Settings className="h-4 w-4" />
                Session Settings
                {settingsOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-4">
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="p-5 bg-card/80 backdrop-blur-sm border-primary/20">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Session Setup
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="session-name">Session Name</Label>
                      <Input id="session-name" placeholder="e.g., Calculus Chapter 5" value={sessionName} onChange={e => setSessionName(e.target.value)} className="bg-background/50" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>Subject</Label>
                        <Select defaultValue="math">
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="english">English</SelectItem>
                            <SelectItem value="nepali">Nepali</SelectItem>
                            <SelectItem value="math">Mathematics</SelectItem>
                            <SelectItem value="physics">Physics</SelectItem>
                            <SelectItem value="chemistry">Chemistry</SelectItem>
                            <SelectItem value="biology">Biology</SelectItem>
                            <SelectItem value="cs">Computer</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Duration</Label>
                        <Select value={String(duration)} onValueChange={handleDurationChange}>
                          <SelectTrigger className="bg-background/50">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 min</SelectItem>
                            <SelectItem value="25">25 min</SelectItem>
                            <SelectItem value="45">45 min</SelectItem>
                            <SelectItem value="60">60 min</SelectItem>
                            <SelectItem value="90">90 min</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-5 bg-card/80 backdrop-blur-sm border-primary/20">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Volume2 className="h-4 w-4" />
                    Ambient Sounds
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {['Rain', 'Forest', 'Ocean', 'Cafe', 'Fireplace', 'Wind'].map(sound => (
                      <Button 
                        key={sound} 
                        variant={activeSound === sound ? "default" : "secondary"} 
                        size="sm" 
                        className={`justify-start ${activeSound === sound ? 'bg-primary' : ''}`}
                        onClick={() => toggleSound(sound)}
                      >
                        <Volume2 className="mr-2 h-3.5 w-3.5" />
                        {sound}
                      </Button>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border">
                    <Button variant="outline" className="w-full justify-start" size="sm">
                      <Music className="mr-2 h-4 w-4" />
                      Connect Spotify
                    </Button>
                  </div>
                </Card>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </div>
  );
};

export default FocusTimer;

