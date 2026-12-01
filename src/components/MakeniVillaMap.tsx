import { useState } from 'react';
import { Compass, MapPin, Minus, Plus, RotateCcw } from 'lucide-react';
import { PHOTOGRAPHER_PROFILE } from '../data/portfolioData';

interface Landmark {
  id: string;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  isStudio?: boolean;
}

const LANDMARKS: Landmark[] = [
  {
    id: 'studio',
    name: 'Misheck Justin Mukabe Studio',
    subtitle: 'Plot 48, Palm Drive, Makeni Villa — Natural-Light Portrait & Print Studio',
    x: 280,
    y: 165,
    isStudio: true,
  },
  {
    id: 'makeni-mall',
    name: 'Makeni Mall',
    subtitle: '8 min drive northwest along Kafue Road corridor',
    x: 135,
    y: 100,
  },
  {
    id: 'kafue-junction',
    name: 'Kafue Road Junction',
    subtitle: 'Main arterial access connecting central Lusaka to Makeni Villa',
    x: 420,
    y: 110,
  },
  {
    id: 'lilayi-corridor',
    name: 'Lilayi Garden Corridor',
    subtitle: 'Popular outdoor wedding & golden-hour portrait grounds',
    x: 375,
    y: 255,
  },
];

export function MakeniVillaMap() {
  const [zoom, setZoom] = useState(1);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark>(LANDMARKS[0]);

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleReset = () => {
    setZoom(1);
    setSelectedLandmark(LANDMARKS[0]);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131822]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#161C28] px-5 py-3.5">
        <div className="flex items-center gap-2 text-xs font-medium text-white">
          <MapPin className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
          <span>Makeni Villa District Map</span>
          <span aria-hidden="true" className="text-[#6B7280]">
            ·
          </span>
          <span className="font-mono tabular-nums text-[#9CA3AF]">
            {PHOTOGRAPHER_PROFILE.coordinates.label}
          </span>
        </div>

        <div className="flex items-center gap-1" role="group" aria-label="Map zoom controls">
          <button
            type="button"
            onClick={handleZoomOut}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0B0E14] text-white hover:bg-[#1F2736] transition-colors"
            aria-label="Zoom out map"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomIn}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0B0E14] text-white hover:bg-[#1F2736] transition-colors"
            aria-label="Zoom in map"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-[#0B0E14] text-white hover:bg-[#1F2736] transition-colors"
            aria-label="Reset map view"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Dark-Mode Architectural SVG Map */}
      <div className="relative h-[300px] w-full overflow-hidden bg-[#0E131B]">
        <svg
          viewBox="0 0 560 320"
          className="h-full w-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `scale(${zoom})`, transformOrigin: '280px 165px' }}
          role="img"
          aria-label="Interactive architectural map showing Misheck Justin Mukabe Studio in Makeni Villa, Lusaka"
        >
          <rect width="560" height="320" fill="#0E131B" />
          <path d="M0 95 L560 75" stroke="#1E2636" strokeWidth="10" fill="none" />
          <path d="M120 0 L160 320" stroke="#1E2636" strokeWidth="8" fill="none" />
          <path d="M405 0 L445 320" stroke="#283247" strokeWidth="14" fill="none" />
          <path d="M0 215 L560 190" stroke="#18202E" strokeWidth="6" fill="none" />
          <path d="M210 75 L255 280" stroke="#18202E" strokeWidth="6" fill="none" />

          {/* Studio Garden Parcel */}
          <rect
            x="238"
            y="132"
            width="84"
            height="64"
            rx="8"
            fill="#1B2230"
            stroke="#F97316"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />

          <text
            x="432"
            y="240"
            fill="#6B7280"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            transform="rotate(-83 432 240)"
          >
            KAFUE RD (T2)
          </text>
          <text
            x="202"
            y="72"
            fill="#6B7280"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
          >
            MAKENI VILLA AVE
          </text>
          <text
            x="246"
            y="188"
            fill="#9CA3AF"
            fontSize="8.5"
            fontFamily="JetBrains Mono, monospace"
          >
            PALM DRIVE
          </text>

          {LANDMARKS.map((landmark) => {
            const isSelected = selectedLandmark.id === landmark.id;
            return (
              <g
                key={landmark.id}
                onClick={() => setSelectedLandmark(landmark)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`Select ${landmark.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedLandmark(landmark);
                  }
                }}
              >
                {landmark.isStudio ? (
                  <>
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r={isSelected ? 22 : 17}
                      fill="#F97316"
                      fillOpacity="0.2"
                    />
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r="8"
                      fill="#F97316"
                      stroke="#0E131B"
                      strokeWidth="2.5"
                    />
                    <text
                      x={landmark.x}
                      y={landmark.y - 16}
                      textAnchor="middle"
                      fill="#F9FAFB"
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      Makeni Villa Studio
                    </text>
                  </>
                ) : (
                  <>
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r={isSelected ? 11 : 8}
                      fill={isSelected ? '#FB923C' : '#6B7280'}
                      fillOpacity="0.22"
                    />
                    <circle
                      cx={landmark.x}
                      cy={landmark.y}
                      r="4.5"
                      fill={isSelected ? '#FB923C' : '#9CA3AF'}
                      stroke="#0E131B"
                      strokeWidth="1.5"
                    />
                    <text
                      x={landmark.x}
                      y={landmark.y + 15}
                      textAnchor="middle"
                      fill="#D1D5DB"
                      fontSize="9.5"
                      fontWeight={isSelected ? '600' : '500'}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                    >
                      {landmark.name}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </svg>

        <div className="pointer-events-none absolute right-3 bottom-3 flex items-center gap-1.5 rounded-md border border-white/15 bg-[#0B0E14]/90 px-2.5 py-1 text-[11px] font-mono text-[#D1D5DB]">
          <Compass className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>N · Lusaka South</span>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#161C28] px-5 py-4">
        <p className="text-xs font-semibold text-[#FB923C]">Selected Pin</p>
        <p className="mt-0.5 text-sm font-semibold text-white">{selectedLandmark.name}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">{selectedLandmark.subtitle}</p>
      </div>
    </div>
  );
}
