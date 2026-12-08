import React, { useState } from 'react';
import { CLINIC_PHOTO_URL, DoctorProfile, FacilityArea, JournalArticle, JourneyStage, ServiceItem } from '../data/clinicData';

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="30"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="33"
          height="33"
          rx="10"
          fill={inverted ? '#D80428' : '#8A0000'}
        />
        <path
          d="M18 9.2V26.8M9.2 18H26.8"
          stroke="#F8F8FA"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="13.2" cy="13.2" r="2.1" fill="#E0003F" />
        <circle cx="22.8" cy="13.2" r="2.1" fill="#E0003F" />
        <circle cx="22.8" cy="22.8" r="2.1" fill="#F8F8FA" fillOpacity="0.88" />
        <circle cx="13.2" cy="22.8" r="2.1" fill="#F8F8FA" fillOpacity="0.88" />
      </svg>
      <span
        className={`font-display text-lg font-semibold tracking-tight ${
          inverted ? 'text-[#F8F8FA]' : 'text-[#3F403F]'
        }`}
      >
        Paw Harmony
      </span>
    </span>
  );
}

/**
 * Resilient editorial photograph frame with graceful CSS/SVG fallback
 */
export function ClinicPhoto({
  alt,
  objectPosition = '50% 50%',
  className = '',
  imgClassName = '',
}: {
  alt: string;
  objectPosition?: string;
  className?: string;
  imgClassName?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`relative overflow-hidden bg-gradient-to-br from-[#EDF2F4] via-[#F8F8FA] to-[#8A0000]/15 flex items-center justify-center p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg viewBox="0 0 120 120" className="w-20 h-20 text-[#8A0000]/30" fill="none">
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1.5" />
          <path d="M60 36V84M36 60H84" stroke="#D80428" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EDF2F4] ${className}`}>
      <img
        src={CLINIC_PHOTO_URL}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Hero Asymmetric Editorial Visual Composition:
 * Combines our real clinic photography (golden retriever & owner + sunlit reception),
 * an organic crimson architectural arc, a secondary feline inset from the clinic's cat alcove,
 * a floating veterinary health symbol, and subtle 3D-shaded paw-print geometry.
 */
export function HeroVisualComposition() {
  return (
    <div className="relative w-full min-h-[430px] sm:min-h-[500px] lg:min-h-[560px] select-none">
      {/* Organic Cool Mist & Crimson background geometry */}
      <svg
        viewBox="0 0 600 580"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] pointer-events-none"
      >
        <defs>
          <radialGradient id="heroCrimsonOrb" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#E0003F" />
            <stop offset="65%" stopColor="#D80428" />
            <stop offset="100%" stopColor="#8A0000" />
          </radialGradient>
          <radialGradient id="paw3d" cx="30%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#E0003F" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#D80428" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#8A0000" stopOpacity="0.96" />
          </radialGradient>
        </defs>
        {/* Organic sweep behind primary frame */}
        <path
          d="M95 58C208 8 446 20 538 112C612 186 588 378 506 474C424 570 212 566 112 486C12 406 -18 108 95 58Z"
          fill="#EDF2F4"
        />
        {/* Striking Crimson architectural ribbon arc */}
        <path
          d="M420 26C514 58 574 146 574 248"
          stroke="url(#heroCrimsonOrb)"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="84" cy="492" r="56" stroke="#D80428" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="84" cy="492" r="34" fill="#D80428" fillOpacity="0.08" />

        {/* Subtle 3D-shaded sculpted paw-print accent top-right */}
        <g transform="translate(490, 56) rotate(14)" opacity="0.92">
          <ellipse cx="26" cy="42" rx="15" ry="12" fill="url(#paw3d)" />
          <ellipse cx="11" cy="21" rx="5.5" ry="7.2" transform="rotate(-18 11 21)" fill="url(#paw3d)" />
          <ellipse cx="23" cy="14" rx="5.5" ry="7.5" transform="rotate(-4 23 14)" fill="url(#paw3d)" />
          <ellipse cx="36" cy="17" rx="5.5" ry="7.4" transform="rotate(14 36 17)" fill="url(#paw3d)" />
          <ellipse cx="45" cy="29" rx="5.2" ry="6.8" transform="rotate(28 45 29)" fill="url(#paw3d)" />
          <ellipse cx="22" cy="39" rx="4.5" ry="2.6" fill="#F8F8FA" fillOpacity="0.32" />
        </g>

        {/* Secondary faint 3D paw motif bottom-right */}
        <g transform="translate(506, 466) rotate(-18) scale(0.75)" opacity="0.28">
          <ellipse cx="26" cy="42" rx="15" ry="12" fill="#8A0000" />
          <ellipse cx="11" cy="21" rx="5.5" ry="7.2" transform="rotate(-18 11 21)" fill="#8A0000" />
          <ellipse cx="23" cy="14" rx="5.5" ry="7.5" transform="rotate(-4 23 14)" fill="#8A0000" />
          <ellipse cx="36" cy="17" rx="5.5" ry="7.4" transform="rotate(14 36 17)" fill="#8A0000" />
          <ellipse cx="45" cy="29" rx="5.2" ry="6.8" transform="rotate(28 45 29)" fill="#8A0000" />
        </g>
      </svg>

      {/* Main Primary Editorial Photograph: Golden Retriever & Veterinarian/Reception Environment */}
      <div className="relative z-10 ml-auto w-[92%] sm:w-[88%] h-[360px] sm:h-[430px] lg:h-[470px] rounded-[2rem] overflow-hidden shadow-[0_24px_60px_-24px_rgba(63,64,63,0.28)] border border-[#3F403F]/10">
        <ClinicPhoto
          alt="Calm golden retriever with owner inside the sunlit timber waiting bay at Paw Harmony Veterinary Care"
          objectPosition="84% 58%"
          className="w-full h-full"
          imgClassName="scale-[1.12] transition-transform duration-700 hover:scale-[1.16]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3F403F]/55 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-[#F8F8FA]">
          <div>
            <p className="text-xs tracking-wide text-[#EDF2F4]/90">Low-Stress Arrival Architecture</p>
            <p className="font-display text-sm sm:text-base font-medium mt-0.5">
              Species-separated bays designed for calmer consultations
            </p>
          </div>
        </div>
      </div>

      {/* Secondary Layered Cat Editorial Inset (framed on the feline alcove of our clinic photo) */}
      <div className="relative sm:absolute z-20 -mt-14 sm:mt-0 sm:bottom-0 sm:left-0 w-[225px] sm:w-[248px] rounded-[1.5rem] bg-[#F8F8FA] p-2.5 shadow-[0_18px_45px_-16px_rgba(138,0,0,0.22)] border border-[#3F403F]/10">
        <div className="h-[150px] sm:h-[168px] rounded-[1rem] overflow-hidden">
          <ClinicPhoto
            alt="Calm cats resting in the dedicated elevated feline waiting alcove at Paw Harmony Veterinary Care"
            objectPosition="73% 56%"
            className="w-full h-full"
            imgClassName="scale-[1.85]"
          />
        </div>
        <div className="px-2 pt-2.5 pb-1 flex items-center justify-between gap-2">
          <div>
            <p className="font-display text-xs font-semibold text-[#3F403F]">Dedicated Feline Alcove</p>
            <p className="text-[11px] text-[#3F403F]/70 mt-0.5">Elevated quiet perches</p>
          </div>
          <span className="w-7 h-7 rounded-full bg-[#EDF2F4] flex items-center justify-center shrink-0">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 5V19M5 12H19"
                stroke="#D80428"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </div>
      </div>

      {/* Floating Veterinary Health Symbol */}
      <div
        className="hidden sm:flex absolute z-20 top-8 left-2 lg:-left-3 w-16 h-16 rounded-2xl bg-[#8A0000] text-[#F8F8FA] items-center justify-center shadow-[0_16px_36px_-10px_rgba(138,0,0,0.45)]"
        aria-hidden="true"
      >
        <svg width="32" height="32" viewBox="0 0 36 36" fill="none">
          <path
            d="M18 30C18 30 7 23.2 7 14.4C7 10.6 9.9 8 13.4 8C15.5 8 17.1 9.1 18 10.6C18.9 9.1 20.5 8 22.6 8C26.1 8 29 10.6 29 14.4C29 23.2 18 30 18 30Z"
            stroke="#F8F8FA"
            strokeWidth="1.8"
          />
          <path d="M18 13.5V22.5M13.5 18H22.5" stroke="#F8F8FA" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Custom Medical Line-Art Illustrations for Each of the 9 Veterinary Services
 */
export function ServiceIllustration({
  id,
  className = 'w-14 h-14',
}: {
  id: ServiceItem['artworkId'];
  className?: string;
}) {
  switch (id) {
    case 'consultation':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path
            d="M21 18V31C21 37.1 25.9 42 32 42C38.1 42 43 37.1 43 31V18"
            stroke="#3F403F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M32 42V47C32 50.3 34.7 53 38 53H41C44.3 53 47 50.3 47 47V39" stroke="#3F403F" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="47" cy="35" r="4" fill="#D80428" />
          <circle cx="21" cy="18" r="2.5" fill="#8A0000" />
          <circle cx="43" cy="18" r="2.5" fill="#8A0000" />
        </svg>
      );
    case 'vaccination':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path d="M40 16L48 24M44 20L24 40L19 45L24 40L20 36L40 16Z" stroke="#3F403F" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 46L14 50" stroke="#D80428" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M29 27L37 35" stroke="#D80428" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M34 22L38 26" stroke="#8A0000" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'diagnostics':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <rect x="16" y="18" width="32" height="24" rx="4" stroke="#3F403F" strokeWidth="2.2" />
          <path d="M20 31H26L29 24L34 37L37 31H44" stroke="#D80428" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M25 47H39" stroke="#3F403F" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'surgery':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path
            d="M32 16C23.2 16 16 23.2 16 32C16 40.8 23.2 48 32 48C40.8 48 48 40.8 48 32"
            stroke="#3F403F"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M32 23V41M23 32H41" stroke="#D80428" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="45" cy="19" r="3.5" fill="#8A0000" />
        </svg>
      );
    case 'dental':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path
            d="M23 20C19.5 20 18 23.5 18.8 28.2L21.5 43.2C22 46 24.4 47 26.2 45L29.6 39.8C30.8 38 33.2 38 34.4 39.8L37.8 45C39.6 47 42 46 42.5 43.2L45.2 28.2C46 23.5 44.5 20 41 20C38 20 35.8 21.8 32 21.8C28.2 21.8 26 20 23 20Z"
            stroke="#3F403F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M38 25.5C39.8 26.2 40.6 28 40.2 30" stroke="#D80428" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'preventive':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path
            d="M32 15L46 21V32.5C46 41.2 39.9 47.7 32 50C24.1 47.7 18 41.2 18 32.5V21L32 15Z"
            stroke="#3F403F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M26 32.5L30.2 36.7L38.5 28" stroke="#D80428" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'senior':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path
            d="M32 46C32 46 18 37.5 18 27.2C18 22.8 21.3 19.5 25.4 19.5C28.1 19.5 30.5 21 32 23.2C33.5 21 35.9 19.5 38.6 19.5C42.7 19.5 46 22.8 46 27.2C46 37.5 32 46 32 46Z"
            stroke="#3F403F"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="32" r="4" fill="#D80428" />
        </svg>
      );
    case 'nutrition':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <path d="M18 36H46L43 45H21L18 36Z" stroke="#3F403F" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 31C24 25.5 28 20.5 33 19C33.5 25 30.2 29.8 24 31Z" stroke="#D80428" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M35 31C35.8 26.8 39 23.8 43 23.2C42.5 27.5 39.6 30.4 35 31Z" stroke="#8A0000" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case 'urgent':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="28" fill="#EDF2F4" />
          <circle cx="32" cy="32" r="15" stroke="#3F403F" strokeWidth="2.2" />
          <path d="M32 23V33L38 37" stroke="#D80428" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M27 14H37" stroke="#8A0000" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

/**
 * Editorial Magazine-Style Doctor Portrait Artwork (Architectural Silhouette + Sculpted Lighting + Monogram)
 */
export function DoctorPortraitArtwork({
  doctor,
  className = '',
}: {
  doctor: DoctorProfile;
  className?: string;
}) {
  const bgMap: Record<DoctorProfile['accentTone'], string> = {
    crimson: 'from-[#3F403F] via-[#543238] to-[#8A0000]',
    burgundy: 'from-[#8A0000] via-[#5D1922] to-[#3F403F]',
    charcoal: 'from-[#2F3130] via-[#3F403F] to-[#5E2A31]',
    mist: 'from-[#3F403F] via-[#4A4C4B] to-[#8A0000]',
  };

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${bgMap[doctor.accentTone]} ${className}`}
      role="img"
      aria-label={`Editorial portrait illustration for ${doctor.name}, ${doctor.role}`}
    >
      {/* Architectural sunlight shafts & circular depth */}
      <svg
        viewBox="0 0 400 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <radialGradient id={`glow-${doctor.id}`} cx="72%" cy="22%" r="65%">
            <stop offset="0%" stopColor="#F8F8FA" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#E0003F" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#3F403F" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`coat-${doctor.id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8F8FA" stopOpacity="0.94" />
            <stop offset="100%" stopColor="#EDF2F4" stopOpacity="0.72" />
          </linearGradient>
        </defs>

        <rect width="400" height="500" fill={`url(#glow-${doctor.id})`} />
        <circle cx="318" cy="96" r="108" stroke="#F8F8FA" strokeOpacity="0.12" strokeWidth="1" />
        <circle cx="318" cy="96" r="68" stroke="#E0003F" strokeOpacity="0.32" strokeWidth="1.5" />
        <path d="M0 390C110 340 270 365 400 315V500H0V390Z" fill="#000000" fillOpacity="0.16" />

        {/* Subtle minimalist architectural veterinarian silhouette with stethoscope */}
        <g transform="translate(52, 82)">
          {/* Head & calm profile silhouette */}
          <circle cx="148" cy="106" r="46" fill="#F8F8FA" fillOpacity="0.18" stroke="#F8F8FA" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Clinical collar & shoulders */}
          <path
            d="M42 355C48 250 92 206 148 206C204 206 248 250 254 355"
            fill={`url(#coat-${doctor.id})`}
            fillOpacity="0.14"
            stroke="#F8F8FA"
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
          {/* Tailored V-neck clinical scrubs + stethoscope */}
          <path d="M114 210L148 268L182 210" stroke="#F8F8FA" strokeOpacity="0.7" strokeWidth="2" strokeLinejoin="round" />
          <path
            d="M112 204C102 248 112 292 148 292C184 292 194 248 184 204"
            stroke="#E0003F"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="148" cy="292" r="9" fill="#D80428" stroke="#F8F8FA" strokeWidth="2" />
          {/* Companion silhouette emblem on side */}
          {doctor.silhouetteType === 'feline-care' ? (
            <path
              d="M214 328C214 294 226 276 238 272L242 254L254 268C262 268 269 272 273 278L285 266L284 286C292 296 294 316 292 336"
              stroke="#F8F8FA"
              strokeOpacity="0.72"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M212 332C214 300 228 282 246 278C252 266 266 262 276 268C284 273 288 282 296 286C300 294 295 304 286 306C282 316 284 326 286 336"
              stroke="#F8F8FA"
              strokeOpacity="0.72"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </g>

        {/* Monogram & credential stamp in clean editorial typography */}
        <text
          x="32"
          y="58"
          fill="#F8F8FA"
          fillOpacity="0.92"
          fontFamily="Sora, sans-serif"
          fontWeight="600"
          fontSize="22"
          letterSpacing="0.06em"
        >
          {doctor.monogram}
        </text>
        <line x1="32" y1="70" x2="72" y2="70" stroke="#E0003F" strokeWidth="2.5" />
      </svg>
    </div>
  );
}

/**
 * Architectural Clinical Suite Artwork for Interior Areas Without Separate Photos
 */
export function FacilityBlueprintArtwork({
  area,
  className = '',
}: {
  area: FacilityArea;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#EDF2F4] via-[#F8F8FA] to-[#E2E9EC] ${className}`}
      role="img"
      aria-label={area.title}
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover"
      >
        {/* Subtle architectural drafting grid */}
        <g stroke="#3F403F" strokeOpacity="0.06" strokeWidth="1">
          <line x1="80" y1="0" x2="80" y2="340" />
          <line x1="160" y1="0" x2="160" y2="340" />
          <line x1="240" y1="0" x2="240" y2="340" />
          <line x1="320" y1="0" x2="320" y2="340" />
          <line x1="400" y1="0" x2="400" y2="340" />
          <line x1="0" y1="85" x2="480" y2="85" />
          <line x1="0" y1="170" x2="480" y2="170" />
          <line x1="0" y1="255" x2="480" y2="255" />
        </g>

        {/* Warm organic crimson accent circle */}
        <circle cx="385" cy="76" r="54" fill="#D80428" fillOpacity="0.09" />
        <circle cx="385" cy="76" r="24" stroke="#D80428" strokeOpacity="0.45" strokeWidth="1.5" />

        {area.blueprintType === 'consultation' && (
          <g transform="translate(76, 66)">
            <rect x="0" y="130" width="210" height="16" rx="4" fill="#3F403F" fillOpacity="0.14" stroke="#3F403F" strokeWidth="1.8" />
            <path d="M36 146V196M174 146V196" stroke="#3F403F" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="24" y="106" width="162" height="24" rx="6" fill="#F8F8FA" stroke="#3F403F" strokeWidth="1.6" />
            <circle cx="272" cy="112" r="34" stroke="#8A0000" strokeWidth="1.8" />
            <path d="M272 96V128M256 112H288" stroke="#D80428" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M12 44H154" stroke="#3F403F" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
            <rect x="24" y="14" width="112" height="58" rx="6" fill="#F8F8FA" stroke="#3F403F" strokeWidth="1.5" />
            <path d="M44 43H66L74 30L84 54L92 43H114" stroke="#D80428" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {area.blueprintType === 'diagnostics' && (
          <g transform="translate(72, 58)">
            <rect x="16" y="18" width="196" height="132" rx="10" fill="#3F403F" stroke="#3F403F" strokeWidth="2" />
            <rect x="30" y="32" width="168" height="104" rx="4" fill="#2B2C2B" />
            {/* Clean thoracic radiograph line art */}
            <path
              d="M72 56C94 48 134 48 156 56M68 74C94 64 134 64 160 74M74 92C96 84 132 84 154 92M114 42V122"
              stroke="#EDF2F4"
              strokeOpacity="0.65"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="114" cy="84" r="14" stroke="#E0003F" strokeWidth="2" />
            <rect x="242" y="64" width="90" height="86" rx="8" fill="#F8F8FA" stroke="#3F403F" strokeWidth="1.8" />
            <path d="M260 120V92M278 120V82M296 120V100M314 120V86" stroke="#D80428" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="16" y1="184" x2="332" y2="184" stroke="#3F403F" strokeOpacity="0.25" strokeWidth="1.5" />
          </g>
        )}

        {area.blueprintType === 'treatment' && (
          <g transform="translate(72, 62)">
            {/* Surgical light arc */}
            <path d="M168 0V36" stroke="#3F403F" strokeWidth="2.5" />
            <path d="M122 52C122 36 214 36 214 52H122Z" fill="#F8F8FA" stroke="#3F403F" strokeWidth="2" />
            <path d="M138 56L124 88M168 56V92M198 56L212 88" stroke="#D80428" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Surgical table */}
            <rect x="64" y="114" width="208" height="16" rx="4" fill="#F8F8FA" stroke="#3F403F" strokeWidth="2" />
            <path d="M168 130V188M128 188H208" stroke="#3F403F" strokeWidth="2.5" strokeLinecap="round" />
            {/* Vital monitor */}
            <rect x="284" y="72" width="66" height="52" rx="6" fill="#8A0000" />
            <path d="M294 98H306L312 86L320 110L325 98H340" stroke="#F8F8FA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
      </svg>
    </div>
  );
}

/**
 * Journey Stage Minimal Veterinary Graphic
 */
export function JourneyStageGraphic({
  type,
  active = false,
}: {
  type: JourneyStage['graphic'];
  active?: boolean;
}) {
  const strokeMain = active ? '#F8F8FA' : '#3F403F';
  const strokeAccent = active ? '#F8F8FA' : '#D80428';

  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-7 h-7" aria-hidden="true">
      {type === 'booking' && (
        <>
          <rect x="7" y="10" width="26" height="23" rx="4" stroke={strokeMain} strokeWidth="2" />
          <path d="M13 6V12M27 6V12M7 17H33" stroke={strokeMain} strokeWidth="2" strokeLinecap="round" />
          <path d="M15 24L18.5 27.5L25.5 20.5" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'consultation' && (
        <>
          <path d="M10 12C10 9.8 11.8 8 14 8H26C28.2 8 30 9.8 30 12V22C30 24.2 28.2 26 26 26H17L11 31V26H14" stroke={strokeMain} strokeWidth="2" strokeLinejoin="round" />
          <path d="M20 13V21M16 17H24" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {type === 'assessment' && (
        <>
          <circle cx="18" cy="18" r="9" stroke={strokeMain} strokeWidth="2" />
          <path d="M25 25L32 32" stroke={strokeMain} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 18H16L17.5 14.5L19.5 21.5L21 18H23" stroke={strokeAccent} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
      {type === 'treatment' && (
        <>
          <path d="M20 33C20 33 8 25.5 8 16.5C8 12.6 11 9.5 14.7 9.5C17.1 9.5 19 10.8 20 12.7C21 10.8 22.9 9.5 25.3 9.5C29 9.5 32 12.6 32 16.5C32 25.5 20 33 20 33Z" stroke={strokeMain} strokeWidth="2" />
          <path d="M20 16V24M16 20H24" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}
      {type === 'followup' && (
        <>
          <path d="M20 8L31 13V21.5C31 28 26.2 32.8 20 35C13.8 32.8 9 28 9 21.5V13L20 8Z" stroke={strokeMain} strokeWidth="2" strokeLinejoin="round" />
          <path d="M15.5 21.5L18.7 24.7L25 18" stroke={strokeAccent} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

/**
 * Editorial Magazine Visual for Pet Health Journal Articles
 */
export function EditorialArticleVisual({
  article,
  className = '',
}: {
  article: JournalArticle;
  className?: string;
}) {
  const palettes: Record<JournalArticle['visualTheme'], { bg: string; accent: string; ring: string }> = {
    vaccine: { bg: 'from-[#8A0000] to-[#3F403F]', accent: '#E0003F', ring: '#EDF2F4' },
    dental: { bg: 'from-[#3F403F] to-[#262726]', accent: '#D80428', ring: '#EDF2F4' },
    senior: { bg: 'from-[#5A1822] to-[#3F403F]', accent: '#E0003F', ring: '#F8F8FA' },
    feline: { bg: 'from-[#EDF2F4] to-[#DCE4E8]', accent: '#8A0000', ring: '#3F403F' },
    nutrition: { bg: 'from-[#EDF2F4] to-[#E6E2E4]', accent: '#D80428', ring: '#3F403F' },
    canine: { bg: 'from-[#3F403F] to-[#6B1320]', accent: '#E0003F', ring: '#EDF2F4' },
  };

  const theme = palettes[article.visualTheme];
  const isLight = article.visualTheme === 'feline' || article.visualTheme === 'nutrition';

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${theme.bg} ${className}`}
      role="img"
      aria-label={`Editorial illustration for ${article.title}`}
    >
      <svg viewBox="0 0 600 380" fill="none" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice">
        <circle cx="470" cy="95" r="145" fill={theme.accent} fillOpacity={isLight ? '0.11' : '0.24'} />
        <circle cx="110" cy="320" r="115" stroke={theme.ring} strokeOpacity="0.16" strokeWidth="1.5" />
        <path
          d="M40 295C160 220 340 315 560 190"
          stroke={theme.accent}
          strokeOpacity={isLight ? '0.35' : '0.55'}
          strokeWidth="2.2"
        />

        {/* Domain silhouette motif */}
        <g transform="translate(225, 96)">
          <circle cx="75" cy="92" r="72" stroke={theme.ring} strokeOpacity="0.24" strokeWidth="1.5" />
          <circle cx="75" cy="92" r="46" fill={theme.accent} fillOpacity={isLight ? '0.12' : '0.25'} />
          {article.visualTheme === 'feline' ? (
            <path
              d="M46 122V74L58 58L70 72H82L94 58L106 74V122C94 128 58 128 46 122Z"
              stroke={isLight ? '#3F403F' : '#F8F8FA'}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ) : article.visualTheme === 'dental' ? (
            <path
              d="M54 64C46 64 43 72 45 83L51 118C52 124 58 126 62 121L70 109C72 105 78 105 80 109L88 121C92 126 98 124 99 118L105 83C107 72 104 64 96 64C89 64 84 68 75 68C66 68 61 64 54 64Z"
              stroke="#F8F8FA"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          ) : (
            <>
              <ellipse cx="75" cy="108" rx="18" ry="14" fill={isLight ? '#8A0000' : '#F8F8FA'} fillOpacity="0.9" />
              <ellipse cx="56" cy="84" rx="6.5" ry="9" transform="rotate(-18 56 84)" fill={isLight ? '#D80428' : '#F8F8FA'} fillOpacity="0.85" />
              <ellipse cx="70" cy="74" rx="6.5" ry="9.2" transform="rotate(-5 70 74)" fill={isLight ? '#D80428' : '#F8F8FA'} fillOpacity="0.85" />
              <ellipse cx="86" cy="77" rx="6.5" ry="9" transform="rotate(14 86 77)" fill={isLight ? '#D80428' : '#F8F8FA'} fillOpacity="0.85" />
              <ellipse cx="97" cy="92" rx="6" ry="8" transform="rotate(28 97 92)" fill={isLight ? '#D80028' : '#F8F8FA'} fillOpacity="0.85" />
            </>
          )}
        </g>

        <text
          x="36"
          y="48"
          fill={isLight ? '#8A0000' : '#F8F8FA'}
          fillOpacity={isLight ? '0.85' : '0.78'}
          fontFamily="Sora, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          {article.category}
        </text>
      </svg>
    </div>
  );
}

/**
 * Dramatic Deep Burgundy Closing Section Visual Composition
 */
export function ClosingCampaignArtwork() {
  return (
    <div className="relative w-full h-[320px] sm:h-[380px] rounded-[2rem] overflow-hidden border border-[#F8F8FA]/15 bg-[#6E0000]">
      <ClinicPhoto
        alt="Golden retriever and cats inside Paw Harmony Veterinary Care's sunlit alcoves"
        objectPosition="82% 56%"
        className="w-full h-full"
        imgClassName="scale-[1.1] opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-[#8A0000]/80 via-[#8A0000]/25 to-transparent pointer-events-none" />
      <svg
        viewBox="0 0 420 380"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <circle cx="360" cy="64" r="78" stroke="#F8F8FA" strokeOpacity="0.22" strokeWidth="1.5" />
        <circle cx="360" cy="64" r="46" stroke="#E0003F" strokeOpacity="0.65" strokeWidth="2" />
        <path d="M360 48V80M344 64H376" stroke="#F8F8FA" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <div className="absolute bottom-5 left-6 right-6 text-[#F8F8FA]">
        <p className="font-display text-sm font-medium">Calm Care for Dogs & Cats</p>
        <p className="text-xs text-[#EDF2F4]/85 mt-1">
          418 Alder Grove Avenue · Same-week consultations & daytime urgent triage
        </p>
      </div>
    </div>
  );
}

/**
 * Interactive Architectural District Map for Contact Page
 */
export function ClinicDistrictMap() {
  const [selectedPin, setSelectedPin] = useState<'entrance' | 'parking' | 'cat-entry' | 'park'>('entrance');

  const pins = {
    entrance: {
      title: 'Main Clinic Entrance',
      detail: 'Step-free access directly onto Alder Grove Avenue with automatic glass doors.',
    },
    parking: {
      title: 'Complimentary Client Parking',
      detail: '12 dedicated patient bays behind Suite 100, including two wide Mobility & Senior Pet bays.',
    },
    'cat-entry': {
      title: 'Quiet Feline Carrier Drop-Off',
      detail: 'Shaded side-bay drop-off leading directly toward our elevated Cat Waiting Alcove.',
    },
    park: {
      title: 'Alder Grove Pocket Green',
      detail: 'Quiet grassy verge 60 metres west for a brief pre-visit sniff and comfort break.',
    },
  };

  return (
    <div className="rounded-[1.5rem] bg-[#EDF2F4] border border-[#3F403F]/10 overflow-hidden">
      <div className="relative h-[300px] sm:h-[340px] w-full bg-[#E5ECEF]">
        <svg viewBox="0 0 640 340" fill="none" className="w-full h-full" aria-label="Interactive clinic access map for 418 Alder Grove Avenue">
          {/* City blocks */}
          <rect x="28" y="24" width="160" height="110" rx="8" fill="#F8F8FA" />
          <rect x="224" y="24" width="220" height="110" rx="8" fill="#F8F8FA" />
          <rect x="478" y="24" width="134" height="110" rx="8" fill="#F8F8FA" />
          <rect x="28" y="182" width="160" height="130" rx="8" fill="#DCE8E2" />
          <rect x="224" y="182" width="220" height="130" rx="8" fill="#F8F8FA" stroke="#8A0000" strokeOpacity="0.28" strokeWidth="1.5" />
          <rect x="478" y="182" width="134" height="130" rx="8" fill="#F8F8FA" />

          {/* Roads */}
          <path d="M0 158H640" stroke="#CBD5D9" strokeWidth="26" />
          <path d="M206 0V340M460 0V340" stroke="#CBD5D9" strokeWidth="20" />
          <path d="M0 158H640" stroke="#F8F8FA" strokeWidth="1.5" strokeDasharray="8 8" />

          {/* Clinic Building footprint */}
          <rect x="252" y="200" width="164" height="82" rx="10" fill="#8A0000" fillOpacity="0.1" stroke="#8A0000" strokeWidth="2" />
          <text x="334" y="238" textAnchor="middle" fill="#8A0000" fontFamily="Sora, sans-serif" fontSize="12" fontWeight="600">
            Paw Harmony
          </text>
          <text x="334" y="255" textAnchor="middle" fill="#3F403F" fontFamily="DM Sans, sans-serif" fontSize="10">
            418 Alder Grove Ave
          </text>

          {/* Street labels */}
          <text x="86" y="162" fill="#3F403F" fontFamily="DM Sans, sans-serif" fontSize="11" fontWeight="600">
            ALDER GROVE AVE
          </text>
          <text x="210" y="96" fill="#3F403F" fontFamily="DM Sans, sans-serif" fontSize="10" transform="rotate(-90 210 96)">
            SW 5TH ST
          </text>
          <text x="108" y="252" textAnchor="middle" fill="#3F403F" fillOpacity="0.72" fontFamily="DM Sans, sans-serif" fontSize="11">
            Pocket Green
          </text>

          {/* Interactive Pins */}
          <g
            onClick={() => setSelectedPin('entrance')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedPin('entrance')}
            aria-label="Main Clinic Entrance"
          >
            <circle cx="334" cy="196" r={selectedPin === 'entrance' ? 16 : 12} fill="#E0003F" fillOpacity="0.2" />
            <circle cx="334" cy="196" r="8" fill="#E0003F" stroke="#F8F8FA" strokeWidth="2.5" />
          </g>

          <g
            onClick={() => setSelectedPin('parking')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedPin('parking')}
            aria-label="Complimentary Client Parking"
          >
            <circle cx="334" cy="296" r={selectedPin === 'parking' ? 15 : 11} fill="#3F403F" fillOpacity="0.18" />
            <circle cx="334" cy="296" r="7" fill="#3F403F" stroke="#F8F8FA" strokeWidth="2" />
          </g>

          <g
            onClick={() => setSelectedPin('cat-entry')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedPin('cat-entry')}
            aria-label="Quiet Feline Carrier Drop-Off"
          >
            <circle cx="426" cy="238" r={selectedPin === 'cat-entry' ? 15 : 11} fill="#8A0000" fillOpacity="0.2" />
            <circle cx="426" cy="238" r="7" fill="#8A0000" stroke="#F8F8FA" strokeWidth="2" />
          </g>

          <g
            onClick={() => setSelectedPin('park')}
            className="cursor-pointer"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setSelectedPin('park')}
            aria-label="Alder Grove Pocket Green"
          >
            <circle cx="144" cy="222" r={selectedPin === 'park' ? 15 : 11} fill="#3F403F" fillOpacity="0.18" />
            <circle cx="144" cy="222" r="7" fill="#3F403F" stroke="#F8F8FA" strokeWidth="2" />
          </g>
        </svg>
      </div>

      {/* Interactive Landmark Selector Strip */}
      <div className="p-5 bg-[#F8F8FA] border-t border-[#3F403F]/10">
        <div className="flex flex-wrap gap-2 mb-3">
          {(
            [
              ['entrance', 'Main Entrance'],
              ['parking', 'Client Parking'],
              ['cat-entry', 'Feline Drop-Off'],
              ['park', 'Pocket Green'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedPin(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedPin === key
                  ? 'bg-[#8A0000] text-[#F8F8FA]'
                  : 'bg-[#EDF2F4] text-[#3F403F] hover:bg-[#3F403F]/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="font-display text-sm font-semibold text-[#3F403F]">{pins[selectedPin].title}</p>
        <p className="text-sm text-[#3F403F]/75 mt-1">{pins[selectedPin].detail}</p>
      </div>
    </div>
  );
}
