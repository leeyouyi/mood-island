import { useMemo } from 'react';
import { useAllEntries } from '../mood/hooks';
import { buildIsland, type IslandItem } from './buildIsland';

export function useIsland(): IslandItem[] | undefined {
  const entries = useAllEntries();
  return useMemo(() => (entries ? buildIsland(entries) : undefined), [entries]);
}
