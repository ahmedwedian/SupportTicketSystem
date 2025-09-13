using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.DAL.Entities
{
    public class Attachment
    {
        public Guid Id { get; set; }

        public string FileName { get; set; } = null!;
        public string FilePath { get; set; } = null!;
        public DateTime UploadedAt { get; set; } = DateTime.UtcNow;

        public Guid TicketId { get; set; }
        public Ticket Ticket { get; set; } = null!;
    }
}
