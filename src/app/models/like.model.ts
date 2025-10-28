// models/like.model.ts
export interface Like {
  id: string;
  userId: string;
  projectId: string;
  createdAt: Date;
}