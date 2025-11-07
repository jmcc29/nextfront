export interface ResponseData {
  error: boolean;
  message: string;
  [key: string]: any;
}

export interface User {
  name: string;
  username: string;
  email: string;
}

export interface Permission {
  scopes: string [];
  rsid: string;
  rsname:string;
}