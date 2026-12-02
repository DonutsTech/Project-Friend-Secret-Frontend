export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
  preference: {
    id: string;
    likesChocolate: string;    
    likesNoChocolate: string;
    notes: string;
    userId: string; 
  }
  receivedBy: string | null;
  gaveTo: string | null;
}