export type UserRole = "Student" | "Faculty" | "Admin";
export type TaskStatus = "Pending" | "In Progress" | "Completed";

export interface IUser {
  _id?: string; 
  name: string; 
  email: string; 
  role: UserRole; 
  department?: string; 
  registrationDate: Date; 
}

export interface ITask {
  _id?: string; 
  title: string; 
  description: string; 
  status: TaskStatus; 
  assignedUser: string | IUser; 
  createdAt: Date; 
  updatedAt: Date; 
}
