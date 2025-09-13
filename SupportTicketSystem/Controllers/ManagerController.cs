using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
namespace SupportTicketSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles ="SupportManager")]
    public class ManagerController : Controller
    {
        private readonly ITicketService _ticketService;
       
        public ManagerController(ITicketService ticketService)
        {
            _ticketService = ticketService;
        }
        [HttpPost("assign-ticket")]
        public async Task<IActionResult> AssignTicket([FromBody] AssignTicketDto dto)
        {
            var result=await _ticketService.AssignTicketAsync(dto);
            if(!result)
            {
                return BadRequest("Cant assign ticket");
            }
            return Ok("Ticket assigned successfull");
        }
        [HttpGet("Statistics")]
        [Authorize(Roles ="SupportManager")]
        public async Task<IActionResult> GetStatistics()
        {
            var stats = await _ticketService.GetTicketStatisticAsync();
            return Ok(stats);
        }
    }
}
