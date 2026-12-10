import { countByType, type IslandItem } from './buildIsland';
import { IslandItemShape, ITEM_LABEL } from './IslandItemShape';
import type { IslandItemType } from './rules';
import styles from './IslandScene.module.css';

const W = 342;
const H = 340;

export function describeIsland(items: readonly IslandItem[]): string {
  if (items.length === 0) return '我的小島：還空空的，只有一棵樹';
  const counts = countByType(items);
  const parts = (Object.keys(counts) as IslandItemType[])
    .filter((t) => counts[t] > 0)
    .map((t) => `${ITEM_LABEL[t]} ${counts[t]}`);
  return `我的小島：${parts.join('、')}`;
}

interface Props {
  items: readonly IslandItem[];
}

/** 純展示元件：只吃 items，不碰資料庫，方便測試和在 Storybook 展示 */
export function IslandScene({ items }: Props) {
  return (
    <div className={styles.frame}>
      <svg
        className={styles.svg}
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={describeIsland(items)}
      >
        {/* 天空 */}
        <circle cx={270} cy={70} r={28} fill="#F6D28B" />
        <g className={styles.cloud} fill="#FFFFFF" opacity={0.9}>
          <ellipse cx={90} cy={72} rx={34} ry={14} />
          <ellipse cx={112} cy={62} rx={22} ry={14} />
        </g>

        {/* 海與小島 */}
        <path d={`M0 230 Q 40 222 80 230 T 160 230 T 240 230 T ${W} 230 V${H} H0Z`} fill="#A9D3CE" />
        <ellipse cx={171} cy={236} rx={120} ry={34} fill="#E9D8B4" />
        <ellipse cx={171} cy={226} rx={104} ry={28} fill="#9CC79A" />

        {/* 島上的樹，永遠都在 */}
        <rect x={150} y={150} width={10} height={70} rx={4} fill="#9A7653" />
        <circle cx={155} cy={140} r={34} fill="#6FAE7C" />
        <circle cx={132} cy={158} r={22} fill="#7DBA88" />
        <circle cx={180} cy={156} r={24} fill="#7DBA88" />

        {/* 由紀錄長出來的東西 */}
        {items.map((it) => (
          <g
            key={it.id}
            data-testid="island-item"
            data-type={it.type}
            transform={`translate(${(it.x * W).toFixed(1)} ${(it.y * H).toFixed(1)}) scale(${it.scale})`}
          >
            <IslandItemShape type={it.type} />
          </g>
        ))}

        <path d="M30 280 q10 -6 20 0 M260 300 q10 -6 20 0" fill="none" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" />
      </svg>
    </div>
  );
}
