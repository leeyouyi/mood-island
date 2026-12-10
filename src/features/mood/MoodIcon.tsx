import type { MoodType } from './types';

interface Props {
  mood: MoodType;
  size?: number;
}

/** 四種天氣的小圖示；顏色跟著 currentColor，由外層決定 */
export function MoodIcon({ mood, size = 36 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {mood === 'sun' && (
        <>
          <circle cx="18" cy="18" r="6.5" fill="currentColor" fillOpacity="0.25" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line key={deg} x1="18" y1="5" x2="18" y2="8.5" transform={`rotate(${deg} 18 18)`} />
          ))}
        </>
      )}
      {mood !== 'sun' && (
        <path
          d="M10 24h16a5.5 5.5 0 0 0 0-11 7.5 7.5 0 0 0-14.3 1.6A4.7 4.7 0 0 0 10 24z"
          fill="currentColor"
          fillOpacity="0.2"
          transform={mood === 'cloud' ? 'translate(0 3)' : 'translate(0 -2)'}
        />
      )}
      {mood === 'rain' && (
        <>
          <line x1="13" y1="26" x2="12" y2="30" />
          <line x1="19" y1="26" x2="18" y2="30" />
          <line x1="25" y1="26" x2="24" y2="30" />
        </>
      )}
      {mood === 'storm' && <path d="M19 24l-4 5h5l-3 5" />}
    </svg>
  );
}
