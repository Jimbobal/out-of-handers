import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function MicIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5 11a7 7 0 0 0 14 0" />
      <line x1="12" y1="18" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

export function GuitarIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M11.9 8.1l4-4 4 4-4 4" />
      <circle cx="9" cy="15" r="4" />
      <path d="M11.83 12.17l4.66-4.66" />
      <path d="M9 11v8" />
    </svg>
  );
}

export function DrumsIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <ellipse cx="12" cy="8" rx="9" ry="3" />
      <path d="M3 8v8a9 3 0 0 0 18 0V8" />
      <path d="M12 11v10" />
      <path d="M7 21l-2 2" />
      <path d="M17 21l2 2" />
    </svg>
  );
}

export function BassIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="8" cy="16" r="5" />
      <path d="M11.5 12.5L20 4" />
      <path d="M18 2l4 4" />
      <path d="M16 4l4 4" />
      <path d="M8 11v10" />
    </svg>
  );
}

export function SaxIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14 3v8a4 4 0 0 1-4 4H7a4 4 0 0 0-4 4v0a2 2 0 0 0 2 2h6a8 8 0 0 0 8-8V5" />
      <circle cx="14" cy="3" r="1.5" />
      <circle cx="10" cy="9" r="0.8" fill="currentColor" />
      <circle cx="8" cy="13" r="0.8" fill="currentColor" />
    </svg>
  );
}

export function TrumpetIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M2 12h12l4-4v8l-4-4" />
      <rect x="6" y="6" width="2" height="6" rx="1" />
      <rect x="10" y="6" width="2" height="6" rx="1" />
      <path d="M18 8v8" />
      <circle cx="20" cy="12" r="2" />
    </svg>
  );
}

export function MusicNoteIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  );
}

export function PlayIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5 3l14 9-14 9V3z" />
    </svg>
  );
}

export function SpotifyIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.42 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

export function AppleMusicIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.997 6.124c0-.738-.065-1.47-.24-2.19-.317-1.31-1.062-2.31-2.18-3.043C21.003.517 20.373.285 19.703.144c-.46-.096-.93-.156-1.4-.183-.144-.013-.288-.013-.432-.013H6.13c-.144 0-.288 0-.432.013-.47.027-.94.087-1.4.183-.67.14-1.3.373-1.873.747C1.305 1.624.56 2.624.243 3.934.068 4.654 0 5.386 0 6.124v11.75c0 .738.065 1.47.24 2.19.317 1.31 1.062 2.31 2.18 3.043.574.374 1.204.606 1.874.747.46.096.93.156 1.4.183.144.013.288.013.432.013h11.741c.144 0 .288 0 .432-.013.47-.027.94-.087 1.4-.183.67-.14 1.3-.373 1.873-.747 1.118-.732 1.863-1.732 2.18-3.042.175-.72.24-1.452.24-2.19V6.124zM17.39 6.83c-.025.59-.075 1.18-.157 1.764-.144 1.064-.4 2.111-.768 3.122-.108.298-.235.585-.392.853-.157.268-.353.498-.594.668-.314.222-.665.27-1.027.179-.367-.093-.587-.36-.62-.755-.013-.158.013-.314.067-.464.054-.15.108-.301.157-.452.13-.402.232-.812.305-1.224.077-.434.122-.872.144-1.313.022-.44.022-.882.022-1.323V8.21c-.085.013-.144.025-.215.04-1.226.235-2.45.475-3.677.71-.265.05-.526.103-.79.157-.27.054-.426.235-.461.508-.013.106-.013.215-.013.323v6.94c0 .25-.04.493-.144.722-.157.346-.43.589-.81.706-.405.124-.802.144-1.193-.018-.405-.166-.628-.482-.667-.916-.05-.515.144-.95.572-1.236.27-.179.572-.276.882-.347.215-.05.43-.085.645-.13.27-.054.45-.235.483-.518.005-.054.005-.108.005-.157v-9.18c0-.144.013-.288.04-.43.067-.347.272-.585.6-.69.144-.044.288-.073.43-.105.755-.157 1.513-.31 2.27-.466.92-.187 1.84-.378 2.76-.564.535-.108 1.073-.222 1.61-.327.323-.067.625-.013.85.235.158.175.232.387.232.62v6.85z" />
    </svg>
  );
}

export function FacebookIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function InstagramIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  );
}

export function YouTubeIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function MailIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m2 7 10 6 10-6" />
    </svg>
  );
}

export function ArrowIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

export function SearchIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

export function MenuIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function CloseIcon(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export const instrumentIcon = {
  Microphone: MicIcon,
  Guitar: GuitarIcon,
  Drums: DrumsIcon,
  Bass: BassIcon,
  Saxophone: SaxIcon,
  Trumpet: TrumpetIcon,
} as const;
