import { User } from "./data/mockUsers";

export interface Message {
  id: string;
  user: User;
  text: string;
  timestamp: Date;
}
