using SupportTicketSystem.DAL.Enums;

namespace SupportTicketSystem.DAL.Entities
{
    public class Ticket
    {
        public Guid Id { get; set; }
        public string ItemName { get; set; } = null!;
        public string TroubleDescription { get; set; } = null!;
        public string? AttachmentPath { get; set; }

        public TicketStatus Status { get; set; } = TicketStatus.New;

        public Guid ClientId { get; set; }
        public User Client { get; set; } = null!;

        public Guid? AssignedEmployeeId { get; set; }
        public User? AssignedEmployee { get; set; }
        public DateTime CreatedAt { get; set; }=DateTime.Now;
        public List<TicketComment>? Comments { get; set; }
        public ICollection<Attachment> Attachments { get; set; } = new List<Attachment>();

    }
}
