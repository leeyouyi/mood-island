import { db } from './index';
import { createMoodRepo } from './moodRepo';

/** App 裡共用的單一 repo；測試時改用 createMoodRepo 自己建 */
export const moodRepo = createMoodRepo(db);
