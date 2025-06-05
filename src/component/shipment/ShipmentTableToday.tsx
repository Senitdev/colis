'use client';

import React, { useEffect, useState } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
} from '@tanstack/react-table';
import axios from 'axios';

type Shipment = {
  shipmentId: string;
  status: string;
  timestamp: Date;
  email: string;
};

const ShipmentTableToday = () => {
  const [data, setData] = useState<Shipment[]>([]);
  const [originalData, setOriginalData] = useState<Shipment[]>([]); // stock de base
  const [sorting, setSorting] = useState<import('@tanstack/react-table').SortingState>([]);
  const [searchId, setSearchId] = useState('');
   const[loading, setLoading] = useState(true);
  // 🔁 Récupérer les données une fois
   const backendUrl = 'http://localhost:8080/api/v1'; // Modifier selon ton backend
  useEffect(() => {
    axios.get(`${backendUrl}/shipment/today`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
        setOriginalData(res.data); // garde l'original pour réinitialiser
      })
      .catch((err) => console.error('Erreur récupération données', err));
  }, []);

  // 🔍 Recherche par ID
  const handleSearch = (e:any) => {
    e.preventDefault();
    if (!searchId.trim()) {
      setData(originalData);
    } else {
      const filtered = originalData.filter((item) =>
        item.shipmentId.toLowerCase().includes(searchId.trim().toLowerCase())
      );
      setData(filtered);
    }
  };

  const columns = [
    {
      header: 'Shipment ID',
      accessorKey: 'shipmentId',
    },
    {
      header: 'Status',
      accessorKey: 'status',
    },
    {
      header: 'Date',
      accessorKey: 'timestamp',
      cell: (info: any) => new Date(info.getValue()).toLocaleString()
    },
    {
      header: 'Email',
      accessorKey: 'email',
    },
  ];

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div style={{ padding: 20 }}>
    {loading && <div className="flex items-center justify-center w-full h-full py-8">Chargement en cours... </div>}
    <h1 className="text-2xl font-bold mb-4">Liste des colis du jour</h1>
      {/* 🔍 Formulaire de recherche */}
      <form onSubmit={handleSearch} style={{ marginBottom: 10 }}>
        <input
          type="text"
          placeholder="Rechercher par ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ padding: '5px', marginRight: '10px' }}
          className="border border-gray-300 rounded-lg"
          required
        />
        <button type="submit" style={{ padding: '5px', borderRadius: '5px', border: '1px solid green' ,cursor: 'pointer'}}>Rechercher</button>
        <button type="button" onClick={() => { setSearchId(''); setData(originalData); }} style={{ marginLeft: '10px' , padding: '5px' ,borderRadius: '5px', border: '1px solid red' , cursor: 'pointer'}}>
          {/* 🔄 Réinitialiser */}
          Réinitialiser
        </button>
        <button style={{ marginLeft: '10px' , padding: '5px', borderRadius: '5px', border: '1px solid orange' ,cursor: 'pointer'}}>afficher la carte</button>
      </form>
      

      {/* 🧾 Tableau des colis */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          {table.getHeaderGroups().map(headerGroup => (
            <tr key={headerGroup.id} style={{ borderBottom: '1px solid #ccc' }}>
              {headerGroup.headers.map(header => (
                <th
                  key={header.id}
                  onClick={header.column.getToggleSortingHandler()}
                  style={{ cursor: 'pointer', padding: '8px', background: '#f0f0f0' }}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {header.column.getIsSorted() === 'asc' && ' 🔼'}
                  {header.column.getIsSorted() === 'desc' && ' 🔽'}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id} style={{ borderBottom: '1px solid #eee' }}>
              {row.getVisibleCells().map(cell => (
                <td key={cell.id} style={{ padding: '8px' }}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* 📄 Pagination */}
      <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between' }}>
        <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
          ◀ Précédent
        </button>
        <span>Page {table.getState().pagination.pageIndex + 1}</span>
        <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
          Suivant ▶
        </button>
      </div>
     
    </div>
    
  );
};

export default ShipmentTableToday;
