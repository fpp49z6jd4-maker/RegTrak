// @polaris/generated — edit with caution

/** ISO 8601 date-time string */
export type ISODateString = string;

/** Unique identifier (UUID v4) */
export type UUID = string;

/** Generic record with string keys */
export type StringRecord<T = unknown> = Record<string, T>;

/** Makes all properties of T optional recursively */
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

/** Makes the specified keys of T required */
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

/** Nullable type */
export type Nullable<T> = T | null;

/** Optional type (may be undefined) */
export type Optional<T> = T | undefined;

/** Non-empty array */
export type NonEmptyArray<T> = [T, ...T[]];

export enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

export interface TimestampedEntity {
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

export interface IdentifiedEntity {
  id: UUID;
}

export interface BaseEntity extends IdentifiedEntity, TimestampedEntity {}
