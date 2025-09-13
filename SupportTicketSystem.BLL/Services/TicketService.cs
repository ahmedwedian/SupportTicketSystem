using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
using SupportTicketSystem.DAL.Entities;
using SupportTicketSystem.DAL.Enums;
using SupportTicketSystem.DAL.Interfaces;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Http;

namespace SupportTicketSystem.BLL.Services
{
    public class TicketService : ITicketService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IEmailService _emailService;
        public TicketService(IUnitOfWork unitOfWork, IEmailService emailService)
        {
            _unitOfWork = unitOfWork;
            _emailService = emailService;
        }
        public async Task<Ticket> CreateTicketAsync(CreateTicketDto dto, Guid clienId)
        {
            var ticket = new Ticket
            {
                ItemName = dto.ItemName,
                TroubleDescription = dto.TrroubleDescription,
                AttachmentPath = dto.AttachmentPath,
                Status = TicketStatus.New,
                ClientId = clienId

            };
            await _unitOfWork.Tickets.AddAsync(ticket);
            await _unitOfWork.SaveAsync();

            var manager = (await _unitOfWork.Users.FindAsync(u => u.UserType == UserType.SupportManager))
                       .FirstOrDefault();
            if(manager !=null)
            {
                string subject = "New Ticket Submitted";
                string body = $"A new ticket has been created by client ID:" + ticket.ClientId + "For Item" + ticket.ItemName;
                await _emailService.SendEmailAsync(manager.Email, subject, body);
            }
            return ticket;
        }
        public async Task<List<Ticket>> GetTicketsForClientAsync(Guid clientId)
        {
            var tickets = await _unitOfWork.Tickets.FindAsync(t => t.ClientId == clientId);
            return tickets.ToList();
        }
        public async Task<bool> AssignTicketAsync(AssignTicketDto dto)
        {
            var ticket = await _unitOfWork.Tickets.GetByIdAsync(dto.TicketId);
            if (ticket == null || ticket.AssignedEmployeeId != null)
            {
                return false;
            }
            var employee = await _unitOfWork.Users.GetByIdAsync(dto.EmployeeId);
            if (employee == null || employee.UserType != UserType.SupportEmployee)
            {
                return false;
            }
            ticket.AssignedEmployeeId = dto.EmployeeId;
            ticket.Status = TicketStatus.Assigned;

            await _unitOfWork.SaveAsync();

            string subject = "New Ticket Assigned to You";
            string body = $"Ticket #{ticket.Id} ({ticket.ItemName}) has been assigned to you.";
            await _emailService.SendEmailAsync(employee.Email, subject, body);

            return true;
        }
        public async Task<bool> CloseTicketAsync(Guid ticketId, Guid employeeId)
        {
            var ticket = await _unitOfWork.Tickets.GetByIdAsync(ticketId);
            if (ticket == null)
            {
                return false;
            }
            if (ticket.AssignedEmployeeId != employeeId)
            {
                return false;
            }
            ticket.Status = TicketStatus.Closed;
            await _unitOfWork.SaveAsync();

            var client = await _unitOfWork.Users.GetByIdAsync(ticket.ClientId);
            if (client != null)
            {
                string subject = "Your Ticket Has Been Closed";
                string body = $"Your ticket #{ticket.Id} has been resolved and closed. Thank you!";
                await _emailService.SendEmailAsync(client.Email, subject, body);
            }

            return true;
        }
        public async Task<IEnumerable<Ticket>> GetTicketsAsync(TicketFilterDto filter)
        {
            var query = _unitOfWork.Tickets.Query();
            if (filter.Status.HasValue)
            {
                query = query.Where(t => t.Status == filter.Status.Value);
            }
            if (filter.AssignedEmployeeId.HasValue)
            {
                query = query.Where(t => t.AssignedEmployeeId == filter.AssignedEmployeeId.Value);
            }
            if (filter.ClientId.HasValue)
            {
                query = query.Where(t => t.ClientId == filter.ClientId.Value);
            }
            if (filter.FromDate.HasValue)
            {
                query = query.Where(t => t.CreatedAt == filter.FromDate.Value);
            }
            if (filter.ToDate.HasValue)
            {
                query = query.Where(t => t.CreatedAt == filter.ToDate.Value);
            }
            return await query.ToListAsync();
        }
        public async Task<TicketStatisticDto> GetTicketStatisticAsync()
        {
            var tickets = await _unitOfWork.Tickets.Query()
                                           .Include(t => t.AssignedEmployee)
                                           .ToListAsync();

            var stats = new TicketStatisticDto
            {
                OpenTickets = tickets.Count(t => t.Status != TicketStatus.Closed),
                CloseTickets = tickets.Count(t => t.Status == TicketStatus.Closed),
                TicketPerEmployee = tickets
                        .Where(t => t.AssignedEmployee != null)
                        .GroupBy(t => new { t.AssignedEmployeeId, t.AssignedEmployee!.FullName })
                        .Select(g => new EmployeeTicketCountDto
                        {
                            EmployeeId = g.Key.AssignedEmployeeId!.Value,
                            EmployeeName = g.Key.FullName,
                            TicketCount = g.Count()
                        }).ToList(),
                TicketByStatus = tickets
                              .GroupBy(t=>t.Status.ToString())
                              .ToDictionary(g=>g.Key,g => g.Count())

             };
            return stats;
        }
        public async Task<bool> UploadAttachmentAsync(Guid ticketId, IFormFile file)
        {
            var ticket = await _unitOfWork.Tickets.GetByIdAsync(ticketId);
            if (ticket == null)
                return false;

            var uploadsFolder = Path.Combine(Directory.GetCurrentDirectory(), "uploads", "tickets");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
            var filePath = Path.Combine(uploadsFolder, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(stream);
            }

            var attachment = new Attachment
            {
                FileName = file.FileName,
                FilePath = filePath,
                TicketId = ticketId
            };

            await _unitOfWork.Attachments.AddAsync(attachment);
            await _unitOfWork.SaveAsync();

            return true;
        }

    }
}
