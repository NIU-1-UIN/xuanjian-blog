export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  author: string;
  publishedAt: Date;
  updatedAt: Date;
  tags: string[];
  volume: string;
  chapterNumber: number;
  wordCount: number;
  readTime: number;
  isPublished: boolean;
  coverImage?: string;
}

export interface Character {
  id: string;
  name: string;
  title: string;
  description: string;
  image?: string;
  cultivation: string;
  family: string;
  status: 'alive' | 'dead' | 'unknown';
  importance: 'main' | 'supporting' | 'minor';
  relationships: string[];
}

export interface WorldView {
  id: string;
  category: 'cultivation' | 'families' | 'artifacts' | 'locations';
  title: string;
  content: string;
  order: number;
  isActive: boolean;
}

export interface Comment {
  id: string;
  postId?: string;
  author: string;
  content: string;
  createdAt: Date;
  isApproved: boolean;
  parentId?: string; // for replies
}

export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

