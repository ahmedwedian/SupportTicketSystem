using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
using System.Security.Claims;

namespace SupportTicketSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles ="ExternalClient")]
    public class TicketsController : Controller
    {
        private readonly ITicketService _ticketService;

        public TicketsController(ITicketService ticketService)
        {
            _ticketService = ticketService;  
        }
        [HttpPost("CreateTicket")]
        public async Task<IActionResult> CreateTicket([FromBody]CreateTicketDto dto)
        {
            var clientId=Guid.Parse(User.FindFirstValue(ClaimTypes.Sid)!);
            var ticket = await _ticketService.CreateTicketAsync(dto, clientId);
            return Ok(ticket);
        }
        [HttpPost("filter")]
        [Authorize(Roles = "SupportManager,SupportEmployee,ExternalClient")]
        public async Task<IActionResult> FilterTickets([FromBody] TicketFilterDto filter)
        {
            var tickets=await _ticketService.GetTicketsAsync(filter);
            return Ok(tickets);
        }
        [HttpPost("{ticketId}/attachments")]
        [Authorize]
        public async Task<IActionResult> UploadAttachment(Guid ticketId, IFormFile file)
        {
            var result = await _ticketService.UploadAttachmentAsync(ticketId, file);
            if (!result)
                return NotFound("Ticket not found.");

            return Ok("File uploaded successfully.");
        }

    }
}
