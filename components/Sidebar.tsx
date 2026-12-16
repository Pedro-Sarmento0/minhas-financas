'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ITEMS = [
  ['/', 'Visão geral'],
  ['/lancamentos', 'Lançamentos'],
  ['/cartao', 'Cartão'],
  ['/comparativo', 'Comparativo'],
  ['/orcamento', 'Orçamento'],
  ['/config', 'Ajustes'],
] as const;

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <nav className="sidebar">
      <div className="brand">
        <span className="brand-logo">
          <Image className="brand-logo-light" src="/asec-logo.png" alt="ASEC" width={797} height={279} priority />
          <Image className="brand-logo-dark" src="/asec-logo-dark.png" alt="" aria-hidden width={797} height={279} priority />
        </span>
        <div>Minhas Finanças<small>controle pessoal</small></div>
      </div>
      {ITEMS.map(([href, label]) => (
        <Link key={href} href={href} className={`nav-item ${pathname === href ? 'active' : ''}`}>{label}</Link>
      ))}
      <div className="spacer" />
    </nav>
  );
}
