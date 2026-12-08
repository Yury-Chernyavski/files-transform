import { Prisma } from '@/generated/prisma/client.js';
import { UserStatus } from '@/generated/prisma/enums.js';
import { FilterStatus } from '@/modules/users/types/user-list.types.js';

export const statusFilters = {
  deleted: {
    deletedAt: { not: null },
  },
  pending: {
    deletedAt: null,
    status: UserStatus.PENDING,
  },
  blocked: {
    deletedAt: null,
    status: UserStatus.BLOCKED,
  },
  active: {
    deletedAt: null,
    status: UserStatus.ACTIVE,
  },
} satisfies Record<FilterStatus, Prisma.UserWhereInput>;

export const CURSOR_SORT_FIELDS = ['created_at', 'email'] as const;
export const CURSOR_SORT_ORDER = ['asc', 'desc'] as const;
