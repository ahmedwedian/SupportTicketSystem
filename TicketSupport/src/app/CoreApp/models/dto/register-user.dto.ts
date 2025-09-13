import { UserType } from '../enums/user-type.enum';

export interface RegisterUserDto {
  fullName?: string | null;
  email?: string | null;
  password?: string | null;
  mobileNumber?: string | null;
  address?: string | null;
  dateOfBirth?: string | null; // ISO string
  userType?: UserType;
}
