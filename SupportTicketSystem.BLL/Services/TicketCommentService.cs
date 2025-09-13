using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
using SupportTicketSystem.DAL.Entities;
using SupportTicketSystem.DAL.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.Services
{
    public class TicketCommentService:ITicketCommentService
    {
        private readonly IUnitOfWork _unitOfWork;

        public TicketCommentService(IUnitOfWork unitOfWork)
        {
            _unitOfWork = unitOfWork;
        }
        public async Task<TicketComment> AddCommentAsync(AddCommentDto dto,Guid userId)
        {
            var ticket = await _unitOfWork.Tickets.GetByIdAsync(dto.TicketId);
            if (ticket == null)
            {
                throw new Exception("Ticket not found!");
            }
            var comment = new TicketComment
            {
                TicketId = dto.TicketId,
                UserId = userId,
                Comment = dto.CommentText,
                CreatedAt = DateTime.Now,
            };
            await _unitOfWork.TicketComments.AddAsync(comment);
            await _unitOfWork.SaveAsync();
            return comment;
        }
        public async Task<IEnumerable<TicketComment>> GetCommentsByTicketIdAsync(Guid ticketId)
        {
            return await _unitOfWork.TicketComments.FindAsync(c => c.TicketId == ticketId);
        }


    }
}
