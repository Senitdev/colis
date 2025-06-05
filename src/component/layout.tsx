import NavLinks from '@/pages/dashboard/nav-links';
import { PowerIcon } from 'lucide-react';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      {/* HEADER */}
      <header className="h-20 md:h-15 bg-blue-600 flex items-end px-6 py-4 text-white shadow">
         {/* LOGO */}
        <div className="flex items-center space-x-4 mt-7">
          <Link href={"/"}>
          <Image
            src="/assets/logoColis.png" // chemin vers ton logo dans /public
            alt="Logo"
            width={48}
            height={48}
            className="rounded"
          />    
          </Link>
          <Link href={"/"}>
        <div className="text-xl font-bold">Tracking Colis</div>
        </Link>
        </div>
      </header>

      {/* CONTENU PRINCIPAL : SIDEBAR + MAIN */}
      <div className="flex flex-1">
        {/* SIDEBAR */}
        <aside className="w-64 bg-gray-100 p-4 space-y-4">
          <NavLinks />
          <button className="flex items-center gap-2 p-2 rounded-md bg-gray-50 hover:bg-sky-100 hover:text-blue-600">
            <PowerIcon className="w-5" />
            <span>Déconnexion</span>
          </button>
        </aside>

        {/* MAIN */}
        <main className="flex-1 p-6 bg-white">{children}</main>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-100 text-center text-sm text-gray-500 py-4">
        © {new Date().getFullYear()}Tracking Colis. Tous droits réservés.
      </footer>
    </div>
  );
}
