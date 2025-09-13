using SupportTicketSystem.DAL.Entities;
using SupportTicketSystem.DAL.Interfaces;


namespace SupportTicketSystem.DAL.Repositories
{
    public class UnitOfWork:IUnitOfWork
    {
        private readonly SupportDbContext _context;

        public IGenericRepositoy<User> Users { get; set; }
        public IGenericRepositoy<Ticket> Tickets { get; set; }
        public IGenericRepositoy<TicketComment> TicketComments { get; set; }
        public IGenericRepositoy<Attachment> Attachments { get; set; }

        public UnitOfWork(SupportDbContext context)
        {
            _context = context;

            Users = new GenericRepository<User>(_context,_context.Users);
            Tickets=new GenericRepository<Ticket>(_context,_context.Tickets);
            TicketComments=new GenericRepository<TicketComment>(_context,_context.TicketComments);
            Attachments = new GenericRepository<Attachment>(_context, _context.Attachments);
        }
        public async Task<int> SaveAsync()
        {
            return await _context.SaveChangesAsync();
        }
        public void Dispose()
        {
            _context.Dispose();
        }
    }
}
