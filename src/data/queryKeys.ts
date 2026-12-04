import type { SubjectCategory } from '../domain/models/academy';

export const queryKeys = {
  courses: {
    all: ['courses'] as const,
    featured: ['courses', 'featured'] as const,
    announcements: ['courses', 'announcements'] as const,
    list: (filters: { search: string; category: SubjectCategory; page: number }) =>
      ['courses', 'list', filters] as const,
    detail: (id: string) => ['courses', 'detail', id] as const,
  },
  videos: {
    all: ['videos'] as const,
    list: (filters: { search: string; category: SubjectCategory }) =>
      ['videos', 'list', filters] as const,
    detail: (id: string) => ['videos', 'detail', id] as const,
  },
  notes: {
    all: ['notes'] as const,
    list: (filters: { search: string; subject: SubjectCategory }) =>
      ['notes', 'list', filters] as const,
  },
  practice: {
    all: ['practice'] as const,
    list: (kind?: 'daily_quiz' | 'mock_test') =>
      ['practice', 'list', kind ?? 'all'] as const,
    detail: (id: string) => ['practice', 'detail', id] as const,
  },
} as const;
