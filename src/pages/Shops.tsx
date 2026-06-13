import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ShoppingBag, Crown, Gem, Star, Zap, Award, Palette, Image, Tag, Sparkles, Trophy, Check, Lock } from 'lucide-react';
import { useShop, avatarFrames, profileThemes, profileTitles, badgeItems, profileEffects } from '@/context/ShopContext';
import { cn } from '@/lib/utils';

// Rarity colors
const getRarityColor = (rarity: string) => {
  switch (rarity) {
    case 'common': return 'bg-muted text-muted-foreground border-border';
    case 'rare': return 'bg-primary/10 text-primary border-primary/30';
    case 'epic': return 'bg-accent/20 text-accent border-accent/40';
    case 'legendary': return 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-600 border-amber-500/30';
    default: return 'bg-muted text-muted-foreground border-border';
  }
};

// Get frame styles for avatar preview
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

const ShopItemCard = ({ 
  item, 
  onPurchase, 
  onEquip, 
  isPurchased, 
  isEquipped 
}: { 
  item: any; 
  onPurchase: () => void; 
  onEquip: () => void;
  isPurchased: boolean;
  isEquipped: boolean;
}) => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <>
      <Card 
        className={cn(
          "p-4 transition-all hover:shadow-md cursor-pointer relative overflow-hidden",
          isEquipped && "ring-2 ring-primary ring-offset-2",
          getRarityColor(item.rarity)
        )}
        onClick={() => setShowPreview(true)}
      >
        {isEquipped && (
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              <Check className="h-3 w-3 mr-1" />
              Equipped
            </Badge>
          </div>
        )}
        
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="text-4xl">{item.icon}</div>
          <div>
            <h3 className="font-bold text-sm">{item.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
          </div>
          
          <div className="flex items-center gap-1 mt-2">
            {isPurchased ? (
              isEquipped ? (
                <Badge variant="outline" className="text-xs">Active</Badge>
              ) : (
                <Button size="sm" variant="outline" className="text-xs" onClick={(e) => { e.stopPropagation(); onEquip(); }}>
                  Equip
                </Button>
              )
            ) : (
              <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-primary/10">
                <Zap className="h-3 w-3 text-primary" />
                <span className="text-sm font-bold">{item.price}</span>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>{item.name}</DialogTitle>
            <DialogDescription>{item.description}</DialogDescription>
          </DialogHeader>
          
          <div className="flex flex-col items-center py-6">
            {/* Avatar Preview */}
            <div className="mb-6">
              <Avatar className="h-24 w-24" style={item.type === 'frame' ? getFrameStyles(item.id) : {}}>
                <AvatarImage src="https://images.alphacoders.com/pokemon/grunge-gengar.jpg" />
                <AvatarFallback className="bg-[#e0ebff] text-primary-foreground text-2xl font-bold">
                  ST
                </AvatarFallback>
              </Avatar>
            </div>

            {/* Theme Preview */}
            {item.type === 'theme' && (
              <div 
                className="w-full h-16 rounded-lg mb-4 flex items-center justify-center text-center p-4"
                style={{ 
                  backgroundColor: item.themeColors.bg,
                  color: item.themeColors.text,
                  border: `2px solid ${item.themeColors.accent}`
                }}
              >
                <span className="text-sm font-medium">Theme Preview: {item.name}</span>
              </div>
            )}

            {/* Title Preview */}
            {item.type === 'title' && (
              <div className="flex items-center gap-2 mb-4">
                {item.prefix && <span>{item.prefix}</span>}
                <span className="text-lg font-bold">{item.displayName}</span>
              </div>
            )}

            {/* Badge Preview */}
            {item.type === 'badge' && (
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </div>
            )}

            {/* Effect Preview */}
            {item.type === 'effect' && item.id !== 'effect-none' && (
              <div className="w-full h-16 rounded-lg bg-muted flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                <span className="ml-2 text-sm">Effect Preview: {item.name}</span>
              </div>
            )}

            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className={getRarityColor(item.rarity)}>
                {item.rarity}
              </Badge>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="outline" onClick={() => setShowPreview(false)}>
              Close
            </Button>
            {!isPurchased ? (
              <Button 
                onClick={() => {
                  onPurchase();
                  setShowPreview(false);
                }}
                className="bg-primary"
              >
                <Zap className="h-4 w-4 mr-2" />
                Purchase for {item.price} XP
              </Button>
            ) : !isEquipped && (
              <Button 
                onClick={() => {
                  onEquip();
                  setShowPreview(false);
                }}
                className="bg-primary"
              >
                <Check className="h-4 w-4 mr-2" />
                Equip
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

const Shops = () => {
  const { 
    xpBalance, 
    purchaseItem, 
    equipItem, 
    isItemPurchased, 
    isItemEquipped 
  } = useShop();
  
  const [activeTab, setActiveTab] = useState('frames');

  const handlePurchase = (item: any) => {
    const success = purchaseItem(item);
    if (!success) {
      // Could show error toast here
    }
  };

  const categories = [
    { id: 'frames', label: 'Avatar Frames', icon: Image, count: avatarFrames.length },
    { id: 'themes', label: 'Profile Themes', icon: Palette, count: profileThemes.length },
    { id: 'titles', label: 'Titles', icon: Crown, count: profileTitles.length },
    { id: 'badges', label: 'Badges', icon: Award, count: badgeItems.length },
    { id: 'effects', label: 'Effects', icon: Sparkles, count: profileEffects.length },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-20 md:pb-8 pt-5 md:pt-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <ShoppingBag className="h-8 w-8" />
            Shop
          </h1>
          <p className="text-muted-foreground mt-1">
            Customize your profile with exclusive items
          </p>
        </div>
        
        {/* XP Balance */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10 border border-primary/20">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Zap className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Your Balance</p>
            <p className="text-xl font-bold">{xpBalance.toLocaleString()} XP</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          {categories.map((cat) => (
            <TabsTrigger key={cat.id} value={cat.id} className="flex items-center gap-2">
              <cat.icon className="h-4 w-4" />
              <span className="hidden md:inline">{cat.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Avatar Frames */}
        <TabsContent value="frames" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Avatar Frames</h2>
              <p className="text-sm text-muted-foreground">Customize your profile picture border</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {avatarFrames.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                onPurchase={() => handlePurchase(item)}
                onEquip={() => equipItem(item.id)}
                isPurchased={isItemPurchased(item.id)}
                isEquipped={isItemEquipped(item.id)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Profile Themes */}
        <TabsContent value="themes" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Profile Themes</h2>
              <p className="text-sm text-muted-foreground">Change your profile's color scheme</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {profileThemes.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                onPurchase={() => handlePurchase(item)}
                onEquip={() => equipItem(item.id)}
                isPurchased={isItemPurchased(item.id)}
                isEquipped={isItemEquipped(item.id)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Profile Titles */}
        <TabsContent value="titles" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Profile Titles</h2>
              <p className="text-sm text-muted-foreground">Show off your achievements with a title</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {profileTitles.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                onPurchase={() => handlePurchase(item)}
                onEquip={() => equipItem(item.id)}
                isPurchased={isItemPurchased(item.id)}
                isEquipped={isItemEquipped(item.id)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Badges */}
        <TabsContent value="badges" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Profile Badges</h2>
              <p className="text-sm text-muted-foreground">Display badges on your profile (max 2)</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {badgeItems.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                onPurchase={() => handlePurchase(item)}
                onEquip={() => equipItem(item.id)}
                isPurchased={isItemPurchased(item.id)}
                isEquipped={isItemEquipped(item.id)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Effects */}
        <TabsContent value="effects" className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Profile Effects</h2>
              <p className="text-sm text-muted-foreground">Add special effects to your profile</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {profileEffects.map((item) => (
              <ShopItemCard
                key={item.id}
                item={item}
                onPurchase={() => handlePurchase(item)}
                onEquip={() => equipItem(item.id)}
                isPurchased={isItemPurchased(item.id)}
                isEquipped={isItemEquipped(item.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Preview Section */}
      <Card className="p-6 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold flex items-center justify-center gap-2">
            <Trophy className="h-5 w-5 text-accent" />
            Your Profile Preview
          </h2>
          <p className="text-sm text-muted-foreground">See how your profile will look with equipped items</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          {/* Avatar with Frame */}
          <div className="relative">
            <Avatar className="h-32 w-32" style={getFrameStyles(isItemEquipped('') ? '' : '')}>
              <AvatarImage src="https://images.alphacoders.com/pokemon/grunge-gengar.jpg" />
              <AvatarFallback className="bg-[#e0ebff] text-primary-foreground text-3xl font-bold">
                ST
              </AvatarFallback>
            </Avatar>
          </div>

          {/* Profile Info Preview */}
          <div className="text-center md:text-left space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-xl font-bold">Student</span>
            </div>
            <p className="text-muted-foreground">Suyan Thapa</p>
            <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
              <Badge variant="secondary">🌅 Early Bird</Badge>
              <Badge variant="secondary">🔥 Streak Master</Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Shops;

