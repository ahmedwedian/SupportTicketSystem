using SupportTicketSystem.DAL.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.DTOs
{
    public class TicketFilterDto
    {
        public TicketStatus? Status {  get; set; }
        public Guid? AssignedEmployeeId {  get; set; }
        public Guid? ClientId {  get; set; }
        public DateTime? FromDate {  get; set; }
        public DateTime? ToDate { get; set; }
    }
}
