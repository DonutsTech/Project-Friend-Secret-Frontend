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
  receivedBy: null | {
    createdAt: string;
    receiverId: string;
    id: string;
    giverId: string;
  };
  gaveTo: null | {
    createdAt: string;
    receiverId: string;
    id: string;
    giverId: string;
    receiver: {
      id: string;
      name: string;
      email: string;
      preference: {
        id: string;
        likesChocolate: string;
        likesNoChocolate: string;
        notes: string;
        userId: string;
      };
    }
  } | null;
}