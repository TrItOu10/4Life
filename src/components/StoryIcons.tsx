import {
  Bike,
  BookOpen,
  CloudRain,
  Coffee,
  Compass,
  Flame,
  GraduationCap,
  Heart,
  Home,
  Leaf,
  Mail,
  Moon,
  Music,
  PawPrint,
  Shapes,
  Sparkles,
  Sunrise,
  Trees,
  Utensils,
  Wrench,
} from 'lucide-react';
import type { StoryIconType } from '../types/game';

const TONE_MAP: Record<StoryIconType, string> = {
  nursery: '#2B3B56',
  toy: '#7A543E',
  park: '#2E5840',
  school: '#3E526B',
  book: '#5F4C3B',
  bike: '#2B6274',
  music: '#6E4554',
  heart: '#8A3E42',
  storm: '#3C4D5E',
  travel: '#2F5C6E',
  home: '#6E5236',
  coffee: '#5B4534',
  craft: '#6F542E',
  garden: '#345E3E',
  feast: '#7D4F2E',
  star: '#34415E',
  letter: '#68553E',
  pet: '#6E543E',
  lantern: '#8A6424',
  dawn: '#875736',
};

export function StoryIconBadge({
  icon,
  size = 56,
}: {
  icon: StoryIconType;
  size?: number;
}) {
  const strokeColor = TONE_MAP[icon] ?? '#433A32';
  const iconSize = Math.round(size * 0.44);
  const props = {
    size: iconSize,
    strokeWidth: 1.6,
    style: { color: strokeColor },
  };

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full border border-[#1e1b18]/12 bg-[#f3ede2]/90"
      style={{
        width: size,
        height: size,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), 0 6px 14px -6px rgba(20,16,12,0.16)',
      }}
      aria-hidden="true"
    >
      {icon === 'nursery' && <Moon {...props} />}
      {icon === 'toy' && <Shapes {...props} />}
      {icon === 'park' && <Trees {...props} />}
      {icon === 'school' && <GraduationCap {...props} />}
      {icon === 'book' && <BookOpen {...props} />}
      {icon === 'bike' && <Bike {...props} />}
      {icon === 'music' && <Music {...props} />}
      {icon === 'heart' && <Heart {...props} />}
      {icon === 'storm' && <CloudRain {...props} />}
      {icon === 'travel' && <Compass {...props} />}
      {icon === 'home' && <Home {...props} />}
      {icon === 'coffee' && <Coffee {...props} />}
      {icon === 'craft' && <Wrench {...props} />}
      {icon === 'garden' && <Leaf {...props} />}
      {icon === 'feast' && <Utensils {...props} />}
      {icon === 'star' && <Sparkles {...props} />}
      {icon === 'letter' && <Mail {...props} />}
      {icon === 'pet' && <PawPrint {...props} />}
      {icon === 'lantern' && <Flame {...props} />}
      {icon === 'dawn' && <Sunrise {...props} />}
    </div>
  );
}
