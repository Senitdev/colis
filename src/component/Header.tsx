'use client'
import { useState } from 'react'
//import { MenuIcon,XIcon} from '@heroicons/react/24/outline';
import {Bars3Icon,XMarkIcon} from '@heroicons/react/24/outline';
import { XIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import RessourcesPage from './ressources/Ressource';
export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const toggleDropdown = (menu: string) => {
    setActiveDropdown(activeDropdown === menu ? null : menu)
  }

  return (
    <header className="bg-white shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-4 mt-2">
                  <Link href="/">
                  <Image
                    src="/assets/logoColis.png" // chemin vers ton logo dans /public
                    alt="Logo"
                    width={48}
                    height={48}
                    className="rounded"
                  /> 
                  </Link>
   <Link href="/"> <span className="text-xl font-bold">Tracking Colis</span></Link>                       
  </div>
        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-6 items-center">
          <div className="relative">
            <button onClick={() => toggleDropdown('produits')} className="text-gray-800 font-medium hover:text-blue-600">
              Produits
            </button>
            {activeDropdown === 'produits' && (
              <div className="absolute top-10 left-0 w-48 bg-white border rounded shadow-md z-10">
                <ul className="flex flex-col">
                  <li className="hover:bg-gray-100 px-4 py-2 cursor-pointer">Produit 1</li>
                  <li className="hover:bg-gray-100 px-4 py-2 cursor-pointer">Produit 2</li>
                </ul>
                <div className="h-1 bg-blue-600 w-full" />
              </div>
            )}
          </div>

          <div className="relative">
            <button onClick={() => toggleDropdown('ressources')} className="text-gray-800 font-medium hover:text-blue-600">
              Ressources
            </button>
            {activeDropdown === 'ressources' && (
              <div className="absolute top-10 right-0 w-200 h-100 bg-white border rounded shadow-md z-10">
               <RessourcesPage/>
                  
                  
                <div className="h-1 bg-blue-600 w-full" />
              </div>
            )}
          </div>

          <button className="text-gray-800 hover:text-blue-600"><Link href="/connexion/login">Connexion</Link></button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"><Link href="/connexion/register">
            Créer un compte</Link>
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <Bars3Icon className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-sm px-4 pb-4">
          <div className="flex flex-col gap-2 mt-2">
            <div>
              <button onClick={() => toggleDropdown('produits')} className="w-full text-left font-medium text-gray-800">
                Produits
              </button>
              {activeDropdown === 'produits' && (
                <div className="ml-4 mt-1 border-l pl-4">
                  <p className="py-1 text-sm text-gray-600">Produit 1</p>
                  <p className="py-1 text-sm text-gray-600">Produit 2</p>
                  <div className="h-1 bg-blue-600 mt-1" />
                </div>
              )}
            </div>

            <div>
              <button onClick={() => toggleDropdown('ressources')} className="w-full text-left font-medium text-gray-800">
                Ressources
              </button>
              {activeDropdown === 'ressources' && (
                <div className="ml-4 mt-1 border-l pl-4">
                  <p className="py-1 text-sm text-gray-600">Docs</p>
                  <p className="py-1 text-sm text-gray-600">Support</p>
                  <div className="h-1 bg-blue-600 mt-1" />
                </div>
              )}
            </div>

            <button className="text-gray-800 text-left">Connexion</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-2">
              Créer un compte
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
