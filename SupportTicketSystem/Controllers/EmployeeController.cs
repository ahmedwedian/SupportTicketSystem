using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SupportTicketSystem.BLL.Interfaces;
using System.Security.Claims;

namespace SupportTicketSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles ="SupportEmployee")]
    public class EmployeeController : Controller
    {
        private readonly ITicketService _ticketService;

        public EmployeeController(ITicketService ticketService)
        {
            _ticketService = ticketService;
        }
        [HttpPost("Close-ticket")]

        public async Task<IActionResult> CloseTicket(Guid ticketId)
        {
            var employeeId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var result=await _ticketService.CloseTicketAsync(ticketId,employeeId);

            if(!result)
            {
                return BadRequest("can't close this ticket!");
            }
            return Ok("Ticket closed succssfull");
        }
    }
}
