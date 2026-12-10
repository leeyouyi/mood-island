import type { IslandItemType } from './rules';

export const ITEM_LABEL: Record<IslandItemType, string> = {
  sunflower: '向日葵',
  grass: '草地',
  mushroom: '小蘑菇',
  shell: '貝殼',
};

/** 每個圖形都以 (0,0) 為「底部中心」繪製，外層用 transform 放到小島上 */
export function IslandItemShape({ type }: { type: IslandItemType }) {
  switch (type) {
    case 'sunflower':
      return (
        <g>
          <rect x={-1} y={-20} width={2} height={20} fill="#5E8F5E" />
          <path d="M0 -8 q-7 -2 -8 -7 q6 0 8 7" fill="#6FAE7C" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse key={deg} cx={0} cy={-26} rx={3} ry={5.5} fill="#F2C14E" transform={`rotate(${deg} 0 -20)`} />
          ))}
          <circle cx={0} cy={-20} r={3.5} fill="#9A7653" />
        </g>
      );
    case 'grass':
      return (
        <g fill="none" stroke="#5E8F5E" strokeWidth={2} strokeLinecap="round">
          <path d="M-6 0 q-1 -7 -4 -11" />
          <path d="M0 0 q0 -9 1 -14" />
          <path d="M6 0 q1 -6 5 -10" />
        </g>
      );
    case 'mushroom':
      return (
        <g>
          <rect x={-3} y={-9} width={6} height={9} rx={2} fill="#F7F1E6" stroke="#D8CDBB" strokeWidth={0.8} />
          <path d="M-10 -8 q10 -16 20 0 z" fill="#E59A6B" />
          <circle cx={-4} cy={-12} r={1.6} fill="#FFF4EA" />
          <circle cx={3} cy={-14} r={1.3} fill="#FFF4EA" />
        </g>
      );
    case 'shell':
      return (
        <g>
          <path d="M-8 0 q8 -18 16 0 z" fill="#F6DCCF" stroke="#C98A6B" strokeWidth={1} />
          <path d="M0 0 V-11 M-4 0 L-2 -10 M4 0 L2 -10" stroke="#C98A6B" strokeWidth={0.8} />
        </g>
      );
  }
}
