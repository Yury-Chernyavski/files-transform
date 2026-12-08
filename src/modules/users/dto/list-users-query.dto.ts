import type {
  CursorOrder,
  FilterStatus,
  CursorSort,
  UserListQuery,
} from '@/modules/users/types/user-list.types.js';
import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';

export class ListUserQueryDto implements UserListQuery {
  @IsInt()
  @Min(1)
  @Max(100)
  @Type(() => Number)
  limit: number = 20;

  @IsIn(['created_at', 'email'])
  sort: CursorSort = 'created_at';

  @IsIn(['desc', 'asc'])
  order: CursorOrder = 'desc';

  @IsOptional()
  @IsIn(['pending', 'active', 'blocked', 'deleted'])
  status?: FilterStatus;

  @IsOptional()
  @IsString()
  @Length(1, 100)
  q?: string;

  @IsOptional()
  @IsString()
  cursor?: string;
}
