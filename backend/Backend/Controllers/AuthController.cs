using backend.Models.DTOs;
using backend.Services;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var (token, user) = authService.Authenticate(request.Username, request.Password);
        if (token == null || user == null) return Unauthorized();
        return Ok(new LoginResponse(token, user));
    }
}