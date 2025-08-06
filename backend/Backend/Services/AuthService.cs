using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using backend.Infrastructure;
using backend.Models;
using Microsoft.IdentityModel.Tokens;

namespace backend.Services;

public interface IAuthService
{
    (string?, User?) Authenticate(string username, string password);
}

public class AuthService(IConfiguration config) : IAuthService
{
    private readonly List<User> _users = [new User { Username = "admin", Password = "TableSense", AuthLevel = AuthLevel.Dm, FirstName = "Admin", LastName = "Admin"}];

    public (string?, User?) Authenticate(string username, string password)
    {
        var user = _users.FirstOrDefault(u => u.Username == username && u.Password == password);
        if (user == null) return (null, null);

        var tokenHandler = new JwtSecurityTokenHandler();
        var key = Encoding.UTF8.GetBytes(config["Jwt:Key"] ?? throw new Exception("Jwt:Key not found in config"));
        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(new[]
            {
                new Claim(ClaimTypes.Name, user.Username)
            }),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials =
                new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };
        var token = tokenHandler.CreateToken(tokenDescriptor);
        return (tokenHandler.WriteToken(token), user);
    }
}