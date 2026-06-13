import { NavLink } from "@/components/NavLink";
import { Home, Timer, BookOpen, Award, Calendar, User, ChevronDown, ShoppingBag, LogOut, Trophy } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useShop } from "@/context/ShopContext";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout = ({
  children,
  hideNav = false
}: LayoutProps) => {
  const { user, logout } = useAuth();
  const { xpBalance } = useShop();

  // Get user initials for avatar
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/auth";
  };

  const navItems = [{
    to: "/",
    icon: Timer,
    label: "Focus Timer",
    tourId: "nav-focus-timer"
  }, {
    to: "/dashboard",
    icon: Home,
    label: "Dashboard",
    tourId: "nav-dashboard"
  }, {
    to: "/leaderboard",
    icon: Trophy,
    label: "Leaderboard",
    tourId: "nav-leaderboard"
  }, {
    to: "/notes",
    icon: BookOpen,
    label: "Notes",
    tourId: "nav-notes"
  }, {
    to: "/achievements",
    icon: Award,
    label: "Achievements",
    tourId: "nav-achievements"
  }, {
    to: "/calendar",
    icon: Calendar,
    label: "Calendar",
    tourId: "nav-calendar"
  }, {
    to: "/profile",
    icon: User,
    label: "Profile",
    tourId: "nav-profile"
  }, {
    to: "/shops",
    icon: ShoppingBag,
    label: "Shop",
    tourId: "nav-shop"
  }];

  return (
    <div className="min-h-screen bg-background">
      {!hideNav && (
        <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
          <div className="flex h-16 items-center justify-between px-8">
            <div className="flex items-center gap-4">
              <img src="/estialogo.png" alt="Estia Logo" className="h-12 w-12" />
              <NavLink to="/" className="no-underline">
                <span className="font-bold text-black pl-0 font-sans text-2xl lowercase cursor-pointer hover:opacity-80 transition-opacity">estia</span>
              </NavLink>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-transparent border border-border">
                <Award className="h-4 w-4 text-black" />
                <span className="text-sm font-bold text-black">{(user?.xp || 0).toLocaleString()} XP</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {user && (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={user.avatar} />
                        <AvatarFallback className="text-xs">{getInitials(user.name)}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm font-medium">{user.name}</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                    <DropdownMenuItem asChild>
                      <NavLink to="/profile" className="flex items-center gap-3 w-full px-3 py-2 text-sm">
                        <User className="h-4 w-4" />
                        My Profile
                      </NavLink>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    {[navItems[0], navItems[1], navItems[2], navItems[3], navItems[4], navItems[5], navItems[7]].map((item) => (
                      <DropdownMenuItem key={item.to} asChild className="cursor-pointer">
                        <NavLink id={item.tourId} to={item.to} className="flex items-center gap-3 w-full px-3 py-2 text-sm" activeClassName="bg-primary/10 text-primary">
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </NavLink>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-500 focus:text-red-500">
                      <LogOut className="h-4 w-4 mr-3" />
                      Log Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              )}
            </div>
          </div>
        </nav>
      )}

      <main className={`px-12 pt-2 md:pt-3 ${hideNav ? '' : ''}`}>
        {children}
      </main>

      {!hideNav && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-lg">
          <div className="flex items-center justify-around px-2 py-2">
            {navItems.slice(0, 5).map(item => (
              <NavLink key={item.to} id={item.tourId} to={item.to} className="flex flex-col items-center gap-1 px-2 py-1.5 rounded-lg text-muted-foreground transition-colors" activeClassName="text-primary">
                <item.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;

