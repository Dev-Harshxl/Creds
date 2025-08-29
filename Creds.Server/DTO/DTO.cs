namespace Creds.Server.DTO
{
    public class RegisterDto
    {
        public string Username { get; set; }
        public string Password { get; set; }  // plain password
    }

    public class LoginDto
    {
        public string Username { get; set; }
        public string Password { get; set; }
    }

    public class TokenRequestDto
    {
        public string RefreshToken { get; set; }
    }
}
