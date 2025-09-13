using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.DAL.Entities;

namespace SupportTicketSystem.BLL.Interfaces
{
    public interface ITicketCommentService
    {
        Task<TicketComment> AddCommentAsync(AddCommentDto dto, Guid userId);
        Task<IEnumerable<TicketComment>> GetCommentsByTicketIdAsync(Guid ticketId);
    }
}
