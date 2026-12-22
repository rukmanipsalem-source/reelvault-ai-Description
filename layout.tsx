import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'ReelVault AI', description: 'Your private saved Reels library' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
