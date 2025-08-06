using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Authorize]
[Route("api/[controller]")]
public class PhotosController: ControllerBase
{
    [HttpGet]
    public IActionResult GetAllPhotos()
    {
        IEnumerable<string> temp = ["a", "b", "c"];
        return Ok(temp);
    }
}