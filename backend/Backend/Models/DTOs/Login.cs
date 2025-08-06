namespace backend.Models.DTOs;

public class LoginRequest
{
    public string Username { get; set; }
    public string Password { get; set; }
}

public class LoginResponse
{
    public string Token { get; set; }
    public string Username { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public AuthLevel AuthLevel { get; set; }
    
    public LoginResponse(string token, User user)
    {
        Token = token;
        Username = user.Username;
        FirstName = user.FirstName;
        LastName = user.LastName;
        AuthLevel = user.AuthLevel;
    }
}