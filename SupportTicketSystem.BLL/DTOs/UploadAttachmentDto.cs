using Microsoft.AspNetCore.Http;

namespace SupportTicketSystem.BLL.DTOs
{
    public class UploadAttachmentDto
    {
        public IFormFile File { get; set; } = null!;
    }
}
