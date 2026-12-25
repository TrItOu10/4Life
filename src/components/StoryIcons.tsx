import type { StoryIconType } from '../types/game';

const BG_MAP: Record<StoryIconType, string> = {
  nursery: '#E8EEF9',
  toy: '#FBEBD6',
  park: '#E2F2E6',
  school: '#E9EEF6',
  book: '#F5EFE2',
  bike: '#E0F1F4',
  music: '#F6E7EC',
  heart: '#FCE8EA',
  storm: '#E5EBF2',
  travel: '#E2EFF2',
  home: '#F7EFE0',
  coffee: '#F2EAE0',
  craft: '#F6ECE0',
  garden: '#E5F2E0',
  feast: '#FCECE0',
  star: '#E4E9F6',
  letter: '#F7F0E4',
  pet: '#F7ECE0',
  lantern: '#FBF0D9',
  dawn: '#FBECE2',
};

export function StoryIconBadge({
  icon,
  size = 64,
}: {
  icon: StoryIconType;
  size?: number;
}) {
  const bg = BG_MAP[icon] || '#F5EFE2';
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-2xl border-2 border-[#241e1a]"
      style={{
        width: size,
        height: size,
        backgroundColor: bg,
        boxShadow: '0 3px 0 #241e1a',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="#241e1a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-[74%] w-[74%]"
      >
        {icon === 'nursery' && (
          <>
            <path d="M36 16a14 14 0 1 0 10 24 11 11 0 1 1-10-24Z" fill="#F6C86E" />
            <circle cx="44" cy="18" r="2.2" fill="#F6C86E" />
            <path d="M16 42h32M20 42v8M44 42v8" />
          </>
        )}
        {icon === 'toy' && (
          <>
            <rect x="14" y="32" width="16" height="16" rx="2" fill="#E97D6E" />
            <rect x="34" y="32" width="16" height="16" rx="2" fill="#70B7CE" />
            <rect x="24" y="16" width="16" height="16" rx="2" fill="#F6C86E" />
          </>
        )}
        {icon === 'park' && (
          <>
            <circle cx="32" cy="24" r="14" fill="#8BC48A" />
            <path d="M32 34v18M32 42l-7-5M32 45l7-5" />
            <path d="M14 52h36" />
          </>
        )}
        {icon === 'school' && (
          <>
            <path d="M12 28 32 14l20 14v22H12V28Z" fill="#F2D7B6" />
            <path d="M27 50V38h10v12" fill="#C97A10" />
            <path d="M32 14v-6M32 8h9v5h-9" fill="#D64545" />
          </>
        )}
        {icon === 'book' && (
          <>
            <path d="M12 18c8 0 15 2 20 7 5-5 12-7 20-7v30c-8 0-15 2-20 6-5-4-12-6-20-6V18Z" fill="#FFFDF8" />
            <path d="M32 25v29M18 27h8M18 34h7M39 27h7M39 34h6" />
          </>
        )}
        {icon === 'bike' && (
          <>
            <circle cx="18" cy="42" r="10" fill="#BFE2E8" />
            <circle cx="46" cy="42" r="10" fill="#BFE2E8" />
            <path d="M18 42l12-18h10l6 18M30 24l-4 18h20M26 24h8M38 18h6" />
          </>
        )}
        {icon === 'music' && (
          <>
            <path d="M24 44V18l24-5v26" />
            <circle cx="18" cy="44" r="6" fill="#E97D6E" />
            <circle cx="42" cy="39" r="6" fill="#F6C86E" />
            <path d="M24 25l24-5" />
          </>
        )}
        {icon === 'heart' && (
          <path
            d="M32 50S12 37 12 24a10 10 0 0 1 20-2 10 10 0 0 1 20 2c0 13-20 26-20 26Z"
            fill="#E97D6E"
          />
        )}
        {icon === 'storm' && (
          <>
            <path d="M18 34a10 10 0 0 1 2-19.8A12 12 0 0 1 43 18a8 8 0 0 1 1 16H18Z" fill="#CBD5E1" />
            <path d="M22 42l-4 8M32 42l-4 8M42 42l-4 8" stroke="#1E7898" />
          </>
        )}
        {icon === 'travel' && (
          <>
            <path d="M10 38l44-20-12 32-11-11-21-1Z" fill="#9ED1DD" />
            <path d="M31 39l11-11" />
          </>
        )}
        {icon === 'home' && (
          <>
            <path d="M12 30 32 14l20 16v20H12V30Z" fill="#F8E2C2" />
            <path d="M27 50V36h10v14" fill="#D68C45" />
            <rect x="20" y="28" width="6" height="6" fill="#F6C86E" />
            <rect x="38" y="28" width="6" height="6" fill="#F6C86E" />
          </>
        )}
        {icon === 'coffee' && (
          <>
            <path d="M16 26h26v14a12 12 0 0 1-12 12H28a12 12 0 0 1-12-12V26Z" fill="#FFFDF8" />
            <path d="M42 30h4a5 5 0 0 1 0 10h-4M22 18c0-3 3-3 3-6M32 18c0-3 3-3 3-6" />
          </>
        )}
        {icon === 'craft' && (
          <>
            <path d="M16 46 42 20l6 6-26 26-8 2 2-8Z" fill="#F6C86E" />
            <path d="M36 26l6 6" />
            <path d="M16 20h10M21 15v10" />
          </>
        )}
        {icon === 'garden' && (
          <>
            <path d="M32 50V26" />
            <path d="M32 34c-10 0-14-8-14-14 8 0 14 4 14 14Z" fill="#8BC48A" />
            <path d="M32 38c10 0 14-8 14-14-8 0-14 4-14 14Z" fill="#6AA876" />
            <path d="M18 50h28" />
          </>
        )}
        {icon === 'feast' && (
          <>
            <path d="M12 34h40c0 11-9 18-20 18s-20-7-20-18Z" fill="#E99A57" />
            <path d="M22 26c0-4 3-4 3-8M32 26c0-4 3-4 3-8M42 26c0-4 3-4 3-8" />
          </>
        )}
        {icon === 'star' && (
          <path
            d="M32 12l5.8 12.6 13.7 1.6-10.2 9.4 2.8 13.6L32 42.3 19.9 49.2l2.8-13.6-10.2-9.4 13.7-1.6L32 12Z"
            fill="#F6C86E"
          />
        )}
        {icon === 'letter' && (
          <>
            <rect x="12" y="18" width="40" height="28" rx="3" fill="#FFFDF8" />
            <path d="M12 20l20 16 20-16" />
            <circle cx="32" cy="34" r="3.5" fill="#D64545" />
          </>
        )}
        {icon === 'pet' && (
          <>
            <circle cx="32" cy="38" r="9" fill="#D9A36A" />
            <circle cx="19" cy="28" r="4.5" fill="#D9A36A" />
            <circle cx="27" cy="20" r="4.5" fill="#D9A36A" />
            <circle cx="37" cy="20" r="4.5" fill="#D9A36A" />
            <circle cx="45" cy="28" r="4.5" fill="#D9A36A" />
          </>
        )}
        {icon === 'lantern' && (
          <>
            <path d="M26 14h12M24 20h16l3 22H21l3-22Z" fill="#F9CE70" />
            <path d="M32 10v4M22 48h20M32 28v8" />
          </>
        )}
        {icon === 'dawn' && (
          <>
            <path d="M18 44a14 14 0 0 1 28 0" fill="#F6C86E" />
            <path d="M10 44h44M32 16v6M16 26l4 4M48 26l-4 4" />
          </>
        )}
      </svg>
    </div>
  );
}
