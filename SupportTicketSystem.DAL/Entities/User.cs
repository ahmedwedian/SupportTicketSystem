using SupportTicketSystem.DAL.Enums;

namespace SupportTicketSystem.DAL.Entities
{
    public class User
    {
        public Guid Id { get; set; }
        public string FullName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
        public string MobileNumber { get; set; } = null!;
        public string? Address { get; set; }
        public string? ImageUrl { get; set; }
        public DateTime DateOfBirth { get; set; }

        public UserType UserType { get; set; }
        public bool IsActive { get; set; } = true;

        public ICollection<Ticket>? TicketsCreated { get; set; }
        public ICollection<Ticket>? TicketsAssigned { get; set; }
        public ICollection<TicketComment>? Comments { get; set; }

    }
}
