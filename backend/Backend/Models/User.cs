namespace backend.Models;

public enum AuthLevel
{
    Player,
    Dm
}

public class User
{
    public int Id { get; set; }
    public required string Username { get; set; }
    public required string Password { get; set; }
    public required string FirstName { get; set; }
    public required string LastName { get; set; }
    public AuthLevel AuthLevel { get; set; } = AuthLevel.Player;
}