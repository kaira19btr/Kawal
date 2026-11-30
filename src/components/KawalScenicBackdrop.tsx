import React from 'react';
import { cn } from '../lib/utils';

interface KawalScenicBackdropProps {
  variant?: 'dashboard' | 'login';
  className?: string;
}

export const KawalScenicBackdrop: React.FC<KawalScenicBackdropProps> = ({
  variant = 'dashboard',
  className,
}) => {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none fixed inset-0 z-0 overflow-hidden select-none',
        className
      )}
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          {/* Light Mode Sky & Terraces */}
          <linearGradient id="kw-sky-light" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#edf4fb" />
            <stop offset="52%" stopColor="#dae9f5" />
            <stop offset="100%" stopColor="#c7e1e8" />
          </linearGradient>
          <linearGradient id="kw-ray-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
            <stop offset="65%" stopColor="#e0f7fa" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kw-valley-light" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7eb0c9" />
            <stop offset="100%" stopColor="#5b91ac" />
          </linearGradient>

          {/* Dark Mode Sky & Terraces */}
          <linearGradient id="kw-sky-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#070e1f" />
            <stop offset="55%" stopColor="#0e1e3f" />
            <stop offset="100%" stopColor="#103849" />
          </linearGradient>
          <linearGradient id="kw-ray-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.14" />
            <stop offset="60%" stopColor="#2dd4bf" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="kw-valley-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#103a52" />
            <stop offset="100%" stopColor="#0a253a" />
          </linearGradient>

          {/* KAWAL Gold Accent Gradient (both themes) */}
          <linearGradient id="kw-gold-stalk" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#c78b24" />
            <stop offset="55%" stopColor="#e5b34b" />
            <stop offset="100%" stopColor="#fce29c" />
          </linearGradient>
          <linearGradient id="kw-gold-stalk-dark" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#8c5f14" />
            <stop offset="55%" stopColor="#c9932c" />
            <stop offset="100%" stopColor="#f0ca72" />
          </linearGradient>
        </defs>

        {/* Sky Background */}
        <rect width="1440" height="900" className="fill-[url(#kw-sky-light)] dark:hidden" />
        <rect width="1440" height="900" className="hidden fill-[url(#kw-sky-dark)] dark:block" />

        {/* Diagonal Atmospheric Sunbeams */}
        <g className="dark:hidden">
          <polygon points="120,0 280,0 590,900 320,900" fill="url(#kw-ray-light)" />
          <polygon points="340,0 470,0 820,900 630,900" fill="url(#kw-ray-light)" opacity="0.7" />
          <polygon points="560,0 680,0 1080,900 900,900" fill="url(#kw-ray-light)" opacity="0.45" />
          <polygon points="0,0 110,0 310,900 90,900" fill="url(#kw-ray-light)" opacity="0.5" />
        </g>
        <g className="hidden dark:block">
          <polygon points="120,0 280,0 590,900 320,900" fill="url(#kw-ray-dark)" />
          <polygon points="340,0 470,0 820,900 630,900" fill="url(#kw-ray-dark)" opacity="0.75" />
          <polygon points="560,0 680,0 1080,900 900,900" fill="url(#kw-ray-dark)" opacity="0.5" />
          <polygon points="0,0 110,0 310,900 90,900" fill="url(#kw-ray-dark)" opacity="0.55" />
        </g>

        {/* Layer 1: Farthest Rolling Silhouette */}
        <path
          d="M0,455 C190,375 340,390 520,455 C710,520 890,420 1110,360 C1255,320 1360,340 1440,385 L1440,900 L0,900 Z"
          className="fill-[#c4d8ea] dark:fill-[#112244]"
        />

        {/* Layer 2: Mid-Far Rolling Silhouette */}
        <path
          d="M0,515 C180,455 360,405 560,475 C740,538 920,475 1130,425 C1285,388 1380,405 1440,435 L1440,900 L0,900 Z"
          className="fill-[#a9c6df] dark:fill-[#142c54]"
        />

        {/* Layer 3: Mid-Near Rolling Silhouette */}
        <path
          d="M0,565 C220,490 420,530 650,585 C865,635 1085,515 1295,480 C1365,468 1410,472 1440,482 L1440,900 L0,900 Z"
          className="fill-[#8fb7cf] dark:fill-[#133859]"
        />

        {/* Layer 4: Foreground Valley Plane */}
        <path
          d="M0,625 C280,585 520,625 780,640 C1040,655 1245,595 1440,565 L1440,900 L0,900 Z"
          className="fill-[url(#kw-valley-light)] dark:hidden"
        />
        <path
          d="M0,625 C280,585 520,625 780,640 C1040,655 1245,595 1440,565 L1440,900 L0,900 Z"
          className="hidden fill-[url(#kw-valley-dark)] dark:block"
        />

        {/* Sweeping Perspective Terraced Bands */}
        <path
          d="M0,678 Q420,645 860,678 T1440,662 L1440,705 Q1010,725 560,695 T0,715 Z"
          className="fill-white/25 dark:fill-teal-300/6"
        />
        <path
          d="M0,742 Q460,715 920,750 T1440,735 L1440,785 Q980,805 510,775 T0,795 Z"
          className="fill-[#101d3b]/8 dark:fill-cyan-300/5"
        />
        <path
          d="M0,818 Q480,795 960,828 T1440,812 L1440,900 L0,900 Z"
          className="fill-[#101d3b]/12 dark:fill-[#071526]/70"
        />

        {/* Subtle Geometric Horizon Accents */}
        <g className="stroke-white/40 dark:stroke-cyan-300/20" fill="none" strokeWidth="1.5" strokeLinecap="round">
          <path d="M210,722 l7,-4 l7,4" />
          <path d="M248,730 l6,-3.5 l6,3.5" />
          <path d="M1140,692 l7,-4 l7,4" />
          <path d="M1192,704 l6,-3.5 l6,3.5" />
          <path d="M1070,755 l8,-4 l8,4" />
        </g>

        {/* Bottom-Left Corner Layered Foliage & KAWAL Gold Grain Motif */}
        <g opacity="0.9">
          {/* Dark Navy / Teal Blades */}
          <path
            d="M-20,900 C10,780 65,670 125,580 C95,695 75,795 62,900 Z"
            className="fill-[#152d54] dark:fill-[#0b1f3d]"
          />
          <path
            d="M30,900 C55,765 110,675 182,615 C140,710 112,805 98,900 Z"
            className="fill-[#155764] dark:fill-[#0f384a]"
          />
          <path
            d="M78,900 C115,805 170,730 245,685 C192,760 158,828 145,900 Z"
            className="fill-[#1d4273] dark:fill-[#132c52]"
          />
          <path
            d="M-10,900 C35,830 85,775 148,742 C108,798 85,848 74,900 Z"
            className="fill-[#167378] dark:fill-[#114957]"
          />

          {/* KAWAL Gold Accent Stalks (Left) */}
          <g className="fill-[url(#kw-gold-stalk)] dark:fill-[url(#kw-gold-stalk-dark)]">
            <path d="M88,900 Q125,770 162,648 L168,650 Q133,772 98,900 Z" />
            <ellipse cx="164" cy="645" rx="7" ry="13" transform="rotate(14 164 645)" />
            <ellipse cx="154" cy="665" rx="6.5" ry="12" transform="rotate(16 154 665)" />
            <ellipse cx="169" cy="672" rx="6.5" ry="12" transform="rotate(12 169 672)" />
            <ellipse cx="147" cy="688" rx="6" ry="11" transform="rotate(18 147 688)" />
            <ellipse cx="161" cy="696" rx="6" ry="11" transform="rotate(12 161 696)" />

            <path d="M168,900 Q208,795 256,702 L261,705 Q215,798 178,900 Z" />
            <ellipse cx="258" cy="700" rx="6.5" ry="12" transform="rotate(22 258 700)" />
            <ellipse cx="245" cy="718" rx="6" ry="11" transform="rotate(24 245 718)" />
            <ellipse cx="261" cy="726" rx="6" ry="11" transform="rotate(18 261 726)" />
            <ellipse cx="235" cy="740" rx="5.5" ry="10" transform="rotate(24 235 740)" />

            <path d="M40,900 Q54,792 78,690 L84,692 Q61,794 50,900 Z" />
            <ellipse cx="81" cy="688" rx="6" ry="11" transform="rotate(10 81 688)" />
            <ellipse cx="73" cy="708" rx="5.5" ry="10.5" transform="rotate(12 73 708)" />
            <ellipse cx="85" cy="714" rx="5.5" ry="10.5" transform="rotate(8 85 714)" />
          </g>
        </g>

        {/* Bottom-Right Corner Layered Foliage & KAWAL Gold Grain Motif */}
        <g opacity="0.9">
          <path
            d="M1460,900 C1430,775 1370,665 1308,572 C1340,690 1362,795 1378,900 Z"
            className="fill-[#152d54] dark:fill-[#0b1f3d]"
          />
          <path
            d="M1408,900 C1382,768 1326,678 1252,618 C1295,712 1325,808 1338,900 Z"
            className="fill-[#155764] dark:fill-[#0f384a]"
          />
          <path
            d="M1355,900 C1318,805 1265,732 1188,688 C1242,762 1278,830 1292,900 Z"
            className="fill-[#1d4273] dark:fill-[#132c52]"
          />
          <path
            d="M1450,900 C1405,830 1352,775 1290,742 C1330,798 1355,848 1366,900 Z"
            className="fill-[#167378] dark:fill-[#114957]"
          />

          {/* KAWAL Gold Accent Stalks (Right) */}
          <g className="fill-[url(#kw-gold-stalk)] dark:fill-[url(#kw-gold-stalk-dark)]">
            <path d="M1348,900 Q1310,770 1272,645 L1266,647 Q1302,772 1338,900 Z" />
            <ellipse cx="1270" cy="642" rx="7" ry="13" transform="rotate(-14 1270 642)" />
            <ellipse cx="1280" cy="662" rx="6.5" ry="12" transform="rotate(-16 1280 662)" />
            <ellipse cx="1265" cy="669" rx="6.5" ry="12" transform="rotate(-12 1265 669)" />
            <ellipse cx="1287" cy="685" rx="6" ry="11" transform="rotate(-18 1287 685)" />
            <ellipse cx="1273" cy="693" rx="6" ry="11" transform="rotate(-12 1273 693)" />

            <path d="M1266,900 Q1226,796 1178,705 L1173,708 Q1219,799 1256,900 Z" />
            <ellipse cx="1176" cy="703" rx="6.5" ry="12" transform="rotate(-22 1176 703)" />
            <ellipse cx="1189" cy="721" rx="6" ry="11" transform="rotate(-24 1189 721)" />
            <ellipse cx="1173" cy="729" rx="6" ry="11" transform="rotate(-18 1173 729)" />
            <ellipse cx="1199" cy="743" rx="5.5" ry="10" transform="rotate(-24 1199 743)" />

            <path d="M1398,900 Q1384,792 1360,690 L1354,692 Q1377,794 1388,900 Z" />
            <ellipse cx="1357" cy="688" rx="6" ry="11" transform="rotate(-10 1357 688)" />
            <ellipse cx="1365" cy="708" rx="5.5" ry="10.5" transform="rotate(-12 1365 708)" />
            <ellipse cx="1353" cy="714" rx="5.5" ry="10.5" transform="rotate(-8 1353 714)" />
          </g>
        </g>
      </svg>

      {/* Soft atmospheric scrim for dashboard readability */}
      {variant === 'dashboard' && (
        <div className="absolute inset-0 bg-slate-50/45 dark:bg-[#0b1325]/45" />
      )}
    </div>
  );
};
