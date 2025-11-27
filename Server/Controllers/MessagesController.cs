using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRServer.Hubs;
using SignalRServer.Services;

namespace SignalRServer.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MessagesController : ControllerBase
{
    private readonly IHubContext<GameHub> _hubContext;
    private readonly GroupManager _groupManager;

    public MessagesController(IHubContext<GameHub> hubContext, GroupManager groupManager)
    {
        _hubContext = hubContext;
        _groupManager = groupManager;
    }

    [HttpPost("{groupName}")]
    public async Task<IActionResult> SendMessageToGroup(string groupName, [FromBody] string message)
    {
        // Ensure group exists or is tracked? 
        // Requirement: "If a client attempts to join an unknown group, create a new group". 
        // Sending to a non-existent group via REST might just be a no-op for clients, but we should allow it.

        await _hubContext.Clients.Group(groupName).SendAsync("ReceiveMessage", "Server", message);
        return Ok(new { Status = "Message Sent", Group = groupName, Message = message });
    }
}
