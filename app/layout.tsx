import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { title: 'SZЕPI. FEEL THE BEAT. — MEUTE', description: 'MEUTE koncertélmény Szepinek — 2027. július 16., Veszprém.' };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="hu"><body>{children}</body></html>; }
