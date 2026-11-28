import type { Bookmark } from './Bookmark.js';

export interface BookmarkGroup {
  title: string;
  description: string;
  bookmarks: Bookmark[];
}
