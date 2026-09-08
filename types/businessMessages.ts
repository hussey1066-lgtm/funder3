export interface BusinessMessageThread {
  id: number;
  sender: string;
  message: string;
  investorId: number;
  businessEmail: string;   // <-- added
  messages?: { sender: string; message: string }[];
}
