import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '../lib/cartStore';
import Header from '../components/header';
import Footer from '../components/footer';

export const metadata: Metadata = {
  title: 'GreenRoots Market — Farm-Fresh Produce',
  description: 'The finest vegetables, fruits and herbs sourced direct from Kenyan farms, delivered to your door.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-cream">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
