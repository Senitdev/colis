'use client';

import React, { useState, useEffect } from 'react';
import axios from 'axios';


export default function CreateShipmentForm() {
  const [formData, setFormData] = useState({
    customerName: '',
    address: '',
    status: 'IN_TRANSIT',
    email: '',
    latitude: '',
    longitude: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [gpsError, setGpsError] = useState('');

  // 📍 Récupérer la position GPS du chauffeur
  useEffect(() => {
    if (typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString(),
          }));
        },
        (error) => {
          console.error('Erreur de géolocalisation', error);
          setGpsError('Impossible de récupérer la position GPS.');
        }
      );
    } else {
      setGpsError('La géolocalisation n’est pas supportée.');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
 const url="http://localhost:8080/api/v1/shipment/create";
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');
    try {
      //const res = await axios.post(`${url}`, formData);
      console.log('Colis créé avec succès', formData);
      setSuccessMessage('Colis créé avec succès ✅');
      setFormData({
        customerName: '',
        address: '',
        status: 'IN_TRANSIT',
        email: '',
        latitude:formData.latitude,
        longitude:formData.longitude,
      });
    } catch (error) {
      console.error('Erreur lors de la création du colis', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: 5 }} className='bg-white shadow-md rounded-lg max-w-md mx-auto'>
      <h2>Créer un nouveau colis 📦</h2>
      {gpsError && <p style={{ color: 'red' }}>{gpsError}</p>}
      <input
        type="text"
        name="customerName"
        placeholder="Nom du client"
        value={formData.customerName}
        onChange={handleChange}
        className='w-full p-2 border border-gray-300 rounded-lg mb-4'
        required
      /><br />

      <input
        type="text"
        name="address"
        placeholder="Adresse"
        value={formData.address}
        onChange={handleChange}
         className='w-full p-2 border border-gray-300 rounded-lg mb-4'
        required
      /><br />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
         className='w-full p-2 border border-gray-300 rounded-lg mb-4'
        required
      /><br />

      <select name="status" value={formData.status} onChange={handleChange} className='w-full p-2 border border-gray-300 rounded-lg mb-4'>
        <option value="IN_TRANSIT">En cours</option>
        <option value="DELIVERED">Livré</option>
        <option value="PENDING">En attente</option>
      </select><br />

      {/* Champs GPS (readonly) */}
      <input
        type="text"
        name="latitude"
        placeholder="Latitude"
        value={formData.latitude}
         className='w-full p-2 border border-gray-300 rounded-lg mb-4'
        readOnly
      /><br />

      <input
        type="text"
        name="longitude"
        placeholder="Longitude"
        value={formData.longitude}
         className='w-full p-2 border border-gray-300 rounded-lg mb-4'
        readOnly
      /><br />

      <button type="submit" disabled={isSubmitting} className='bg-blue-500 text-white p-2 rounded-lg w-full hover:bg-blue-600 transition duration-200'>
        {isSubmitting ? 'Création en cours...' : 'Créer le colis'}
      </button>

      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
    </form>
  );
}
