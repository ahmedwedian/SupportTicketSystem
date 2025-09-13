// src/app/models/dto/add-comment.dto.ts
export interface AddCommentDto {
  ticketId?: string; // uuid
  commentText?: string | null;
}
