import {
  CURSOR_SORT_FIELDS,
  CURSOR_SORT_ORDER,
} from '@/modules/users/constants/statusFilters.js';

export type CursorSort = (typeof CURSOR_SORT_FIELDS)[number];

export type CursorOrder = (typeof CURSOR_SORT_ORDER)[number];

export type FilterStatus = 'pending' | 'active' | 'blocked' | 'deleted';

export type UserListQuery = {
  cursor?: string;
  limit: number;
  q?: string;
  status?: FilterStatus;
  sort: CursorSort;
  order: CursorOrder;
};

export type UserListItem = {
  id: string;
  email: string;
  name: string | null;
  createdAt: Date;
  status: FilterStatus;
};

export type UserListResponse = {
  items: UserListItem[];
  nextCursor: string | null;
};

export type UserListCursor = {
  v: 1;
  sort: CursorSort;
  order: CursorOrder;
  value: string;
  id: string;
};

export const isOneOf = <T>(value: unknown, values: readonly T[]): value is T => {
  return values.some((item) => item === value);
};
