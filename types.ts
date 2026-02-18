
export type Role = 'ADMIN' | 'MEMBER';

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  password?: string;
  nim?: string;
  prodi?: string;
}

export interface Activity {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: 'WORKSHOP' | 'TRAINING' | 'COMPETITION' | 'SEMINAR';
}

export interface Material {
  id: string;
  title: string;
  type: 'PDF' | 'VIDEO' | 'MODULE' | 'LINK';
  url: string;
  description: string;
  uploadedAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'EVENT' | 'COMPETITION' | 'WORKSHOP';
  imageUrl: string;
  date: string;
}

export interface Attendance {
  id: string;
  userId: string;
  userName: string;
  activityId: string;
  activityTitle: string;
  timestamp: string;
}

export interface Inventory {
  id: string;
  itemName: string;
  quantity: number;
  status: 'GOOD' | 'REPAIR' | 'BROKEN';
}

export interface Achievement {
  id: string;
  title: string;
  year: string;
  description: string;
}
