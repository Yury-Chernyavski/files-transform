import {
  CURSOR_SORT_FIELDS,
  CURSOR_SORT_ORDER,
} from '@/modules/users/constants/statusFilters.js';
import {
  CursorOrder,
  CursorSort,
  isOneOf,
  UserListCursor,
} from '@/modules/users/types/user-list.types.js';
import { BadRequestException } from '@nestjs/common';
import { isUUID } from 'class-validator';
import { Buffer } from 'node:buffer';

const isUserListCursor = (value: unknown): value is UserListCursor => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const cursor = value as Record<string, unknown>;

  return (
    cursor.v === 1 &&
    isOneOf(cursor.sort, CURSOR_SORT_FIELDS) &&
    isOneOf(cursor.order, CURSOR_SORT_ORDER) &&
    typeof cursor.value === 'string' &&
    typeof cursor.id === 'string'
  );
};

export const encodeUserListCursor = (cursor: UserListCursor): string => {
  const json = JSON.stringify(cursor);
  return Buffer.from(json, 'utf-8').toString('base64url');
};

export const decodeUserListCursor = (
  rawCursor: string,
  sort: CursorSort,
  order: CursorOrder,
): UserListCursor => {
  let cursorData: unknown;

  try {
    cursorData = JSON.parse(
      Buffer.from(rawCursor, 'base64url').toString('utf-8'),
    );
  } catch {
    throw new BadRequestException('Invalid cursor format');
  }

  if (
    !isUserListCursor(cursorData) ||
    cursorData.order !== order ||
    cursorData.sort !== sort
  ) {
    throw new BadRequestException('Invalid cursor payload');
  }

  if (
    cursorData.sort === 'created_at' &&
    Number.isNaN(new Date(cursorData.value).getTime())
  ) {
    throw new BadRequestException('Invalid cursor date');
  }

  return cursorData;
};

export const buildUserListCursorConditions = (cursor: UserListCursor) => {
  const operator = cursor.order === 'desc' ? 'lt' : 'gt';

  if (cursor.sort === 'created_at') {
    const value = new Date(cursor.value);

    return {
      OR: [
        { createdAt: { [operator]: value } },
        {
          createdAt: value,
          id: { [operator]: cursor.id },
        },
      ],
    };
  }

  return {
    OR: [
      { [cursor.sort]: { [operator]: cursor.value } },
      {
        [cursor.sort]: cursor.value,
        id: { [operator]: cursor.id },
      },
    ],
  };
};
