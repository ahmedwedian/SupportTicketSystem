using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;

namespace SupportTicketSystem.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    
    public class AuthController : Controller
    {
        private readonly IUserService _userService;

        public AuthController(IUserService userService)
        {
            _userService = userService;
        }
        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterUserDto dto)
        {
            var result = await _userService.RegisterAsync(dto);
            if (!result)
            {
                return BadRequest("Email Already Exist!");
            }
            return Ok("Registerd successfull");

        }
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var result = await _userService.LoginAsync(dto);
            if (result == null)
            {
                return Unauthorized("Invalid Email or Password!");
            }
            return Ok(result);
        }
    }
}