using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.DAL.Entities;
using Microsoft.AspNetCore.Http;

namespace SupportTicketSystem.BLL.Interfaces
{
    public interface ITicketService
    {
        Task<Ticket> CreateTicketAsync(CreateTicketDto dto, Guid clientId);
        Task<List<Ticket>> GetTicketsForClientAsync(Guid clientId);
        Task<bool> AssignTicketAsync(AssignTicketDto dto);
        Task<bool> CloseTicketAsync(Guid ticketId, Guid employeeId);
        Task<IEnumerable<Ticket>> GetTicketsAsync(TicketFilterDto filter);
        Task<TicketStatisticDto> GetTicketStatisticAsync();
        Task<bool> UploadAttachmentAsync(Guid ticketId, IFormFile file);


    }
}
