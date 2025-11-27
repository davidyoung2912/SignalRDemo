import React, { useState, useEffect, useRef } from 'react';
import { HubConnectionBuilder, LogLevel } from '@microsoft/signalr';

const ClientCard = ({ client, onRemove, availableGroups }) => {
    const [connection, setConnection] = useState(null);
    const [messages, setMessages] = useState([]);
    const [currentGroup, setCurrentGroup] = useState('');
    const [status, setStatus] = useState('Disconnected');

    useEffect(() => {
        const newConnection = new HubConnectionBuilder()
            .withUrl("http://localhost:5114/gameHub") // Adjust port if needed
            .configureLogging(LogLevel.Information)
            .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (connection) {
            connection.start()
                .then(() => {
                    setStatus('Connected');
                    connection.on("ReceiveMessage", (user, message) => {
                        setMessages(prev => [...prev, { user, message, timestamp: new Date() }]);
                    });
                })
                .catch(e => console.log('Connection failed: ', e));
        }
    }, [connection]);

    const joinGroup = async (groupName) => {
        if (connection && groupName) {
            try {
                if (currentGroup) {
                    await connection.invoke("LeaveGroup", currentGroup);
                }
                await connection.invoke("JoinGroup", groupName);
                setCurrentGroup(groupName);
            } catch (e) {
                console.error(e);
            }
        }
    };

    const leaveGroup = async () => {
        if (connection && currentGroup) {
            try {
                await connection.invoke("LeaveGroup", currentGroup);
                setCurrentGroup('');
            } catch (e) {
                console.error(e);
            }
        }
    };

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px', width: '300px' }}>
            <h3>Client: {client.name}</h3>
            <p>Status: {status}</p>
            <p>Current Group: {currentGroup || 'None'}</p>
            
            <div style={{ marginBottom: '10px' }}>
                <select onChange={(e) => joinGroup(e.target.value)} value={currentGroup}>
                    <option value="">Select Group...</option>
                    {availableGroups.map(g => (
                        <option key={g} value={g}>{g}</option>
                    ))}
                </select>
                <button onClick={leaveGroup} disabled={!currentGroup}>Leave Group</button>
            </div>

            <div style={{ marginBottom: '10px' }}>
                <input type="text" placeholder="New Group Name" id={`new-group-${client.id}`} />
                <button onClick={() => {
                    const input = document.getElementById(`new-group-${client.id}`);
                    if (input.value) {
                        joinGroup(input.value);
                        input.value = '';
                    }
                }}>Join New Group</button>
            </div>

            <div style={{ height: '150px', overflowY: 'auto', border: '1px solid #eee', padding: '5px' }}>
                {messages.map((m, i) => (
                    <div key={i} style={{ fontSize: '0.8em' }}>
                        <strong>{m.user}:</strong> {m.message}
                    </div>
                ))}
            </div>

            <button onClick={() => onRemove(client.id)} style={{ marginTop: '10px', backgroundColor: '#ff4444', color: 'white' }}>Remove Client</button>
        </div>
    );
};

export default ClientCard;
