'use client';
import {
  UserGroupIcon,
  HomeIcon,
 ChartBarIcon,
 MapIcon,
 GlobeAltIcon,
 PlusCircleIcon,
 ArrowRightIcon,
 ClockIcon,
 DocumentTextIcon
} from  '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { use } from 'react';
// Map of links to display in the side navigation.
// Depending on the size of the application, this would be stored in a database.
const links = [
  { name: 'Home', href: '/colis/dasbord', icon: HomeIcon },
   { name: 'Colis du jour', href: '/dashboard', icon: DocumentTextIcon },
  {
    name: 'add Colis',
    href: '/dashboard/add',
    icon: PlusCircleIcon,
  },
  { name: 'Update Colis', href: '/colis/update', icon: ArrowRightIcon },
  { name: 'Suivis Colis', href: '/colis/suivis', icon: GlobeAltIcon },
  { name: 'Map', href: '/colis/carte', icon: MapIcon },
  { name: 'Statistics', href: '/colis/statistiques', icon: ChartBarIcon },
    { name: 'Real time', href: '/stream', icon: ClockIcon },
  // Add more links as needed
];

export default function NavLinks() {
  const pathname=usePathname();
  return (
    <nav className="space-y-2">
      {links.map((link) => {
        const LinkIcon = link.icon;
        return (
          <Link
            key={link.name}
            href={link.href}
            className={clsx(
              'flex h-[48px] grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
              {
                'bg-sky-100 text-blue-600': pathname === link.href,
              },
            )
            }
          >
            <LinkIcon className="w-6" />
            <p className="hidden md:block">{link.name}</p>
          </Link>
        );
      })}
    </nav>
  );
}
