import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import ClientCard from './components/ClientCard';
import GroupManager from './components/GroupManager';

function App() {
  const [clients, setClients] = useState([]);
  const [availableGroups, setAvailableGroups] = useState([]);

  const addClient = () => {
    setClients(prev => [...prev, { id: uuidv4(), name: `Client ${prev.length + 1}` }]);
  };

  const removeClient = (id) => {
    setClients(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div className="App">
      <h1>SignalR Multi-Client Simulator</h1>

      <GroupManager onGroupsUpdated={setAvailableGroups} />

      <div style={{ padding: '20px' }}>
        <button onClick={addClient} style={{ fontSize: '1.2em', padding: '10px' }}>Add New Client</button>
        <div style={{ display: 'flex', flexWrap: 'wrap' }}>
          {clients.map(client => (
            <ClientCard
              key={client.id}
              client={client}
              onRemove={removeClient}
              availableGroups={availableGroups}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
