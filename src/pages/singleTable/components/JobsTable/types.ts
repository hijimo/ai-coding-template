import type { Job } from '@/types';

export type JobsTableProps = {
  /**
   * 编辑任务回调
   */
  onEdit?: (record: Job) => void;

  /**
   * 新建任务回调
   */
  onCreateNew?: () => void;
};
