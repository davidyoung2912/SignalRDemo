using Microsoft.AspNetCore.Mvc;
using SignalRServer.Services;

namespace SignalRServer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GroupsController : ControllerBase
{
    private readonly GroupManager _groupManager;

    public GroupsController(GroupManager groupManager)
    {
        _groupManager = groupManager;
    }

    [HttpGet]
    public IActionResult GetGroups()
    {
        return Ok(_groupManager.GetGroups());
    }

    [HttpDelete("{groupName}")]
    public IActionResult DeleteGroup(string groupName)
    {
        _groupManager.RemoveGroup(groupName);
        // In a real app, we might also want to disconnect all clients in that group or notify them.
        // For now, we just remove it from tracking.
        return Ok(new { Status = "Group Deleted", Group = groupName });
    }
}
