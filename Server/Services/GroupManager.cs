using System.Collections.Concurrent;

namespace SignalRServer.Services;

public class GroupManager
{
    // Dictionary to store groups and their members (ConnectionIds)
    private readonly ConcurrentDictionary<string, ConcurrentDictionary<string, bool>> _groups = new();

    public void AddConnectionToGroup(string groupName, string connectionId)
    {
        var group = _groups.GetOrAdd(groupName, _ => new ConcurrentDictionary<string, bool>());
        group.TryAdd(connectionId, true);
    }

    public void RemoveConnectionFromGroup(string groupName, string connectionId)
    {
        if (_groups.TryGetValue(groupName, out var group))
        {
            group.TryRemove(connectionId, out _);
            // Optional: Remove group if empty? Requirement says "allow groups to be deleted", implies manual deletion or persistence.
            // For now, we'll keep it simple.
        }
    }

    public void RemoveGroup(string groupName)
    {
        _groups.TryRemove(groupName, out _);
    }

    public IEnumerable<string> GetGroups()
    {
        return _groups.Keys;
    }

    public IEnumerable<string> GetConnectionsInGroup(string groupName)
    {
        if (_groups.TryGetValue(groupName, out var group))
        {
            return group.Keys;
        }
        return Enumerable.Empty<string>();
    }
}
