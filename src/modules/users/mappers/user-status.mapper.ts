import { UserStatus } from '@/generated/prisma/enums.js';
import { FilterStatus } from '@/modules/users/types/user-list.types.js';

export const mapUserStatus = (
  status: UserStatus,
  deletedAt: Date | null,
): FilterStatus => {
  if (deletedAt !== null) return 'deleted';

  switch (status) {
    case UserStatus.ACTIVE:
      return 'active';
    case UserStatus.PENDING:
      return 'pending';
    case UserStatus.BLOCKED:
      return 'blocked';
    default:
      throw new Error(`Unsupported user status: ${status}`);
  }
};
