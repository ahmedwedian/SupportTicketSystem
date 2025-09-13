using SupportTicketSystem.DAL.Enums;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace SupportTicketSystem.BLL.DTOs
{
    public class RegisterUserDto
    {
        public string FullName { get; set; } = null!;
        public string Email { get; set; } = null!;
        public string Password { get; set; } = null!;
        public string MobileNumber { get; set; } = null!;
        public string? Address { get; set; }
        public DateTime? DateOfBirth { get; set; } = DateTime.Now;
        public UserType userType { get; set; }
    }
}
