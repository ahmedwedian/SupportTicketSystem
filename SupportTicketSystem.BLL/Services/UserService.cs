using SupportTicketSystem.BLL.DTOs;
using SupportTicketSystem.BLL.Interfaces;
using SupportTicketSystem.DAL.Entities;
using SupportTicketSystem.DAL.Enums;
using SupportTicketSystem.DAL.Interfaces;
using Microsoft.IdentityModel.Tokens;
using SupportTicketSystem.BLL.Settings;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Options;


namespace SupportTicketSystem.BLL.Services
{
    public class UserService:IUserService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly JwtSetting? _jwtSetting;
        private readonly IEmailService _emailService;
        public UserService(IUnitOfWork unitOfWork, IEmailService emailService,IOptions<JwtSetting> jwtSetting)
        {
            _unitOfWork = unitOfWork;
            _emailService = emailService;
            _jwtSetting=jwtSetting.Value;
        }

        public async Task<bool> RegisterAsync(RegisterUserDto dto)
        {
            var exists=(await _unitOfWork.Users.FindAsync(u=>u.Email==dto.Email)).Any();

            if (exists)
            {
                return false;
            }
            var user = new User
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Password = dto.Password,
                MobileNumber = dto.MobileNumber,
                Address = dto.Address,
                DateOfBirth = dto.DateOfBirth??DateTime.Now,
                UserType = dto.userType,
                IsActive = true
            };
            await _unitOfWork.Users.AddAsync(user);
            await _unitOfWork.SaveAsync();

            string subject = "Welcome to Support Ticket System";
            string body = $"Hello {user.FullName},<br/>" +
                          "Your account has been created successfully.<br/>" +
                          "You can now login to submit your tickets.";
            await _emailService.SendEmailAsync(user.Email, subject, body);

            return true;

        }

        public async Task<LoginResponseDto> LoginAsync(LoginDto dto)
        {
            var user = (await _unitOfWork.Users.FindAsync(u =>
                                              u.Email == dto.Email &&
                                              u.Password == dto.Password &&
                                              u.IsActive)).FirstOrDefault();

            if(user==null)
            {
                return null;
            }
            var claims = new[]
    {
        new Claim(JwtRegisteredClaimNames.Sub, user.Email),
        new Claim(ClaimTypes.Sid, user.Id.ToString()),
        new Claim(ClaimTypes.Email, user.FullName),
        new Claim(ClaimTypes.Role, user.UserType.ToString())
    };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_jwtSetting.Key));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: _jwtSetting.Issuer,
                audience: _jwtSetting.Audience,
                claims: claims,
                expires: DateTime.UtcNow.AddDays(_jwtSetting.ExpireDays),
                signingCredentials: creds
            );

            return new LoginResponseDto
            {
                Token = new JwtSecurityTokenHandler().WriteToken(token),
                UserType = (int?)user.UserType,
            };

        }

    }
}
