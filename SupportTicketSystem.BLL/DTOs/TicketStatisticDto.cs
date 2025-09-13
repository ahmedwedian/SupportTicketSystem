using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.DTOs
{
    public class TicketStatisticDto
    {
        public int OpenTickets {  get; set; }
        public int CloseTickets { get; set; }
        public List<EmployeeTicketCountDto> TicketPerEmployee { get; set; } = new();
        public Dictionary<string, int> TicketByStatus { get; set; } = new();
    }
}
