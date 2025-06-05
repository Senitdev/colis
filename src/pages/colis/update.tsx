'use client';
import React, { useState } from 'react';
import axios from 'axios';
interface shipment {
    customerName: string;
    status: string;  
  };
const UpdateShipmentStatus = () => {
  const [shipmentId, setShipmentId] = useState('');
  const [shipment, setShipment] = useState<shipment | null>(null);
  const [newStatus, setNewStatus] = useState('');
  const [message, setMessage] = useState('');
  const[olStatus, setOldStatus] = useState('');
  const backendUrl = 'http://localhost:8080/api/v1'; // Modifier selon ton backend

  const fetchShipment = async () => {
    try {
      const res = await axios.get(`${backendUrl}/shipment/${shipmentId}`);
      setShipment(res.data);
      setOldStatus(res.data.status);
      setMessage('');
    } catch (err) {
    
      setMessage("❌ Colis non trouvé.");
      setShipment(null);
    }
  };

  const updateStatus = async () => {
    try {
      await axios.put(`${backendUrl}/shipment/update/${shipmentId}`, {
        status: newStatus,   
      });
   
      setMessage('✅ Statuts mis à jour avec succès.');
      fetchShipment();
    } catch (err) {
      setMessage("❌ Échec de la mise à jour.");
    }
  };
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');   
    const [status, setStatus] = useState('IN_TRANSIT');
    const handleCreate = async () => {  
    }
  return (
    <div style={{ maxWidth: 500, margin: '2rem auto' }}>
      <h2>📦 Mise à jour de colis (Transporteur)</h2>
      <input
        type="text"
        placeholder="ID du colis"
        value={shipmentId}
        onChange={(e) => setShipmentId(e.target.value)}
        style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
      />
      <button onClick={fetchShipment} className='bg-blue-500 text-white p-2 rounded-lg w-full hover:bg-blue-600 transition duration-200 hover:cursor-pointer'>🔍 Rechercher</button>

      {shipment && (
        <div style={{ marginTop: '1rem' }}>
          <div className='bg-gray-100 p-4 rounded-lg shadow-md'>
          <h3 style={{ marginBottom: '10px' }}>Détails du colis</h3>
          <p><strong>Client :</strong> {shipment.customerName}</p>
          <p style={{ marginTop: '10px' ,padding: '8px'}}><strong>Statut actuel :</strong> {shipment.status}</p>
          </div>
          <h3 style={{ marginTop: '20px' }}>Mettre à jour le statut</h3>

          <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} style={{ marginTop: '10px',padding: '8px', width: '100%', borderRadius: '4px', border: '1px solid #ccc' }}>
            <option value="">-- Choisir un nouveau statut --</option>
            <option value="IN_TRANSIT">En cours</option>
            <option value="DELIVERED">Livré</option>
            <option value="FAILED">Échec</option>
          </select>

          <br />
          <button onClick={updateStatus} disabled={!newStatus || olStatus !== "IN_TRANSIT"} style={{ marginTop: '10px',width: '100%', padding: '8px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px' }}>
            ✅ Mettre à jour
          </button>
        </div>
      )}
      {message && <p style={{ marginTop: '1rem', color: 'blue' }}>{message}</p>}
    </div>
    
  );
};

export default UpdateShipmentStatus;
