export interface Follow {
  id: string;
  followerId: string;  // quien sigue
  followingId: string; // a quien sigue
  createdAt: Date;
}
