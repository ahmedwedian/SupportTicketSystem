using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
using System.Security.Claims;

namespace SupportTicketSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CommentController : Controller
    {
        private readonly ITicketCommentService _ticketCommentService;

        public CommentController(ITicketCommentService ticketCommentService)
        {
            _ticketCommentService = ticketCommentService;
        }
        [HttpPost("comment")]
        public async Task<IActionResult> AddComment([FromBody] AddCommentDto dto)
        {
            var userId = Guid.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
            var comment = await _ticketCommentService.AddCommentAsync(dto,userId);
            return Ok(comment);
        }
        [HttpGet("{ticketId}")]
        public async Task<IActionResult> GetComment(Guid ticketId)
        {
            var comment=await _ticketCommentService.GetCommentsByTicketIdAsync(ticketId);
            return Ok(comment);
        }
    }
}
