// src/app/models/dto/create-ticket.dto.ts
export interface CreateTicketDto {
  itemName?: string | null;
  trroubleDescription?: string | null; // spelled as in Swagger
  attachmentPath?: string | null;
}
