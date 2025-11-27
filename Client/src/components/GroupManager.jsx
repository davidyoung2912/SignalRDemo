import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GroupManager = ({ onGroupsUpdated }) => {
    const [groups, setGroups] = useState([]);
    const [newGroup, setNewGroup] = useState('');

    const fetchGroups = async () => {
        try {
            const response = await axios.get('http://localhost:5114/api/groups');
            setGroups(response.data);
            onGroupsUpdated(response.data);
        } catch (error) {
            console.error("Error fetching groups", error);
        }
    };

    useEffect(() => {
        fetchGroups();
        const interval = setInterval(fetchGroups, 2000); // Poll for groups
        return () => clearInterval(interval);
    }, []);

    const deleteGroup = async (groupName) => {
        try {
            await axios.delete(`http://localhost:5114/api/groups/${groupName}`);
            fetchGroups();
        } catch (error) {
            console.error("Error deleting group", error);
        }
    };

    return (
        <div style={{ padding: '20px', borderBottom: '1px solid #ccc' }}>
            <h2>Group Manager</h2>
            <ul>
                {groups.map(g => (
                    <li key={g}>
                        {g} <button onClick={() => deleteGroup(g)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default GroupManager;
