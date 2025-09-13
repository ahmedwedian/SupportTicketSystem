using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;
using MailKit.Security;
using SupportTicketSystem.BLL.Interfaces;
using SupportTicketSystem.BLL.Settings;

public class MailTrapEmailService : IEmailService
{
    private readonly MailSettings _mailSetting;

    public MailTrapEmailService(IOptions<MailSettings> mailSetting)
    {
        _mailSetting = mailSetting.Value;

        if (string.IsNullOrEmpty(_mailSetting.SmtpServer))
            throw new ArgumentException("SMTP Server must be provided.");

        if (_mailSetting.Port <= 0)
            throw new ArgumentException("SMTP port must be greater than zero");
    }

    public async Task SendEmailAsync(string to, string subject, string body)
    {
        var email = new MimeMessage();
        email.From.Add(new MailboxAddress(_mailSetting.FromName, _mailSetting.FromEmail));
        email.To.Add(MailboxAddress.Parse(to));
        email.Subject = subject;

        var builder = new BodyBuilder
        {
            HtmlBody = body
        };
        email.Body = builder.ToMessageBody();

        using var smtp = new SmtpClient();

        await smtp.ConnectAsync(_mailSetting.SmtpServer, 2525 , SecureSocketOptions.Auto);

        await smtp.AuthenticateAsync(_mailSetting.Username, _mailSetting.Password);

        await smtp.SendAsync(email);

        await smtp.DisconnectAsync(true);
    }
}
