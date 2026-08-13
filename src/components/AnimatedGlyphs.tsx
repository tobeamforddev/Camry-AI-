import React from 'react';

interface GlyphProps {
  className?: string;
  isActive?: boolean;
}

// 1. Projects & Workflows Animated Glyph (Home / Grid structure)
export const ProjectsGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:scale-110 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-gray-900'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 10.5L12 3L21 10.5V20C21 20.5523 20.5523 21 20 21H4C3.44772 21 3 20.5523 3 20V10.5Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-all duration-300 ${isActive ? 'stroke-[2px]' : ''}`}
    />
    <path
      d="M9 21V13.5C9 13.2239 9.22386 13 9.5 13H14.5C14.7761 13 15 13.2239 15 13.5V21"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-all duration-300 group-hover:translate-y-[-1px] ${isActive ? 'stroke-black fill-black/10' : ''}`}
    />
    {isActive && (
      <circle cx="12" cy="8.5" r="1.5" fill="currentColor" className="animate-pulse" />
    )}
  </svg>
);

// 2. AI Agents Animated Glyph (Robot Head with Radar Scanning)
export const BotAgentGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:scale-110 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-gray-900'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Head frame */}
    <rect
      x="4"
      y="7"
      width="16"
      height="12"
      rx="3"
      stroke="currentColor"
      strokeWidth="1.75"
      className={`transition-all duration-300 ${isActive ? 'stroke-[2px]' : ''}`}
    />
    {/* Antenna */}
    <path
      d="M12 7V3M12 3C11.1716 3 10.5 2.32843 10.5 1.5C10.5 0.671573 11.1716 0 12 0C12.8284 0 13.5 0.671573 13.5 1.5C13.5 2.32843 12.8284 3 12 3Z"
      stroke="currentColor"
      strokeWidth="1.5"
      className={`transition-all duration-300 group-hover:animate-bounce ${isActive ? 'stroke-amber-500 fill-amber-400/20' : ''}`}
    />
    {/* Animated eyes */}
    <circle
      cx="8.5"
      cy="12"
      r="1.25"
      fill="currentColor"
      className={`transition-transform duration-300 group-hover:scale-125 ${isActive ? 'fill-emerald-600 animate-ping' : ''}`}
    />
    <circle
      cx="15.5"
      cy="12"
      r="1.25"
      fill="currentColor"
      className={`transition-transform duration-300 group-hover:scale-125 ${isActive ? 'fill-emerald-600 animate-ping' : ''}`}
    />
    <circle cx="8.5" cy="12" r="1.25" fill="currentColor" />
    <circle cx="15.5" cy="12" r="1.25" fill="currentColor" />
    {/* Mouth grid */}
    <path
      d="M8.5 16H15.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="transition-all duration-300 group-hover:stroke-[2px]"
    />
  </svg>
);

// 3. Canvas Builder Animated Glyph (Pen Draft & Connecting Spark Node)
export const CanvasBuilderGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:scale-110 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-gray-900'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16 2L22 8L7.5 22.5H1.5V16.5L16 2Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`transition-all duration-300 group-hover:-rotate-6 origin-bottom-left ${isActive ? 'stroke-[2.25px] fill-black/5' : ''}`}
    />
    <path
      d="M13 5L19 11"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {/* Floating Animated Sparks */}
    <circle
      cx="4"
      cy="20"
      r="1"
      fill="currentColor"
      className={`transition-all duration-300 ${isActive ? 'fill-teal-600 animate-ping' : ''}`}
    />
  </svg>
);

// 4. Notifications Ringing Bell Glyph
export const BellGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:rotate-12 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-gray-900'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18 8A6 6 0 0 0 6 8C6 15 3 17 3 17H21S18 15 18 8Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.73 21A2 2 0 0 1 10.27 21"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// 5. Help Question Mark Glyph
export const HelpGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5" }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:rotate-12 text-gray-500 group-hover:text-gray-900`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
    <path
      d="M9.09 9A3 3 0 0 1 15 9C15 11 12 11.5 12 13.5"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
    />
    <circle cx="12" cy="17" r="1" fill="currentColor" />
  </svg>
);

// 6. Templates / Search Glyph
export const SearchGlyph: React.FC<GlyphProps> = ({ className = "w-5 h-5", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:scale-110 ${isActive ? 'text-black' : 'text-gray-500 group-hover:text-gray-900'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.75" />
    <path d="M21 21L16.05 16.05" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

// 7. Folder Animated Glyph
export const FolderGlyph: React.FC<GlyphProps> = ({ className = "w-4 h-4", isActive }) => (
  <svg
    className={`${className} transition-all duration-300 group-hover:translate-x-0.5 ${isActive ? 'text-black' : 'text-gray-500'}`}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 19V9C22 7.89543 21.1046 7 20 7H12L10 5H4C2.89543 5 2 5.89543 2 7V19C2 20.1046 2.89543 21 4 21H20C21.1046 21 22 20.1046 22 19Z"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={isActive ? "currentColor" : "none"}
      fillOpacity={isActive ? 0.08 : 0}
    />
  </svg>
);
