using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.DTOs
{
    public class CreateTicketDto
    {
        public string ItemName { get; set; } = null!;
        public string TrroubleDescription { get; set; } = null!;
        public string? AttachmentPath { get; set; }
    }
}
