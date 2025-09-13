using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.DTOs
{
    public class AddCommentDto
    {
        public Guid TicketId { get; set; }
        public string CommentText { get; set; } = null!;
    }
}
