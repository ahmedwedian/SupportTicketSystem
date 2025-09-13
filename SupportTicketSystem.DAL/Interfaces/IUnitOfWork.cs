using SupportTicketSystem.DAL.Entities;
using SupportTicketSystem.DAL.Repositories;

namespace SupportTicketSystem.DAL.Interfaces
{
    public interface IUnitOfWork:IDisposable
    {
        IGenericRepositoy<User> Users { get; }
        IGenericRepositoy<Ticket> Tickets { get; }
        IGenericRepositoy<TicketComment> TicketComments { get; }
        IGenericRepositoy<Attachment> Attachments { get; }
        Task<int>SaveAsync();

    }
}
