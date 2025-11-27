using Microsoft.AspNetCore.SignalR;
using SignalRServer.Services;

namespace SignalRServer.Hubs;

public class GameHub : Hub
{
    private readonly GroupManager _groupManager;

    public GameHub(GroupManager groupManager)
    {
        _groupManager = groupManager;
    }

    public async Task JoinGroup(string groupName)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, groupName);
        _groupManager.AddConnectionToGroup(groupName, Context.ConnectionId);
        await Clients.Group(groupName).SendAsync("ReceiveMessage", "System", $"{Context.ConnectionId} has joined the group {groupName}.");
    }

    public async Task LeaveGroup(string groupName)
    {
        await Groups.RemoveFromGroupAsync(Context.ConnectionId, groupName);
        _groupManager.RemoveConnectionFromGroup(groupName, Context.ConnectionId);
        await Clients.Group(groupName).SendAsync("ReceiveMessage", "System", $"{Context.ConnectionId} has left the group {groupName}.");
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        // Cleanup logic could go here, but since a connection can be in multiple groups, 
        // and we don't strictly track which groups a connection is in within GroupManager for reverse lookup efficiently without more overhead,
        // we will rely on explicit LeaveGroup or just let it be. 
        // Ideally, we'd track connection -> groups mapping to clean up _groupManager on disconnect.
        // For this simple requirement, we'll assume explicit actions or simple group management.

        await base.OnDisconnectedAsync(exception);
    }
}
