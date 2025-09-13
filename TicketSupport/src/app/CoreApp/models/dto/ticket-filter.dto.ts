// src/app/models/dto/ticket-filter.dto.ts
import { TicketStatus } from '../enums/ticket-status.enum';

export interface TicketFilterDto {
  status?: TicketStatus;
  assignedEmployeeId?: string | null; // uuid
  clientId?: string | null; // uuid
  fromDate?: string | null; // ISO string
  toDate?: string | null; // ISO string
}
