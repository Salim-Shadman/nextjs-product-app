import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function Hero() {
  return (
    <section className="bg-background text-center py-20">

      <h1 className="text-5xl font-bold mb-4">Welcome to FutureStore</h1>


      <p className="text-xl text-muted-foreground mb-8">
        Your one-stop shop for tomorrows technology, today.
      </p>


      <Link href="/products" className="inline-block bg-primary text-primary-foreground font-bold py-2 px-4 rounded hover:bg-primary/90">
        Explore Products
      </Link>

    </section>
  );
}

function ProductHighlights() {
  return (
    <section className="container mx-auto px-4 py-12">

      <h2 className="text-3xl font-bold text-center mb-8">Product Highlights</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="border p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Quantum Laptop</h3>
          <p className="text-muted-foreground">Experience computing beyond the classical limit.</p>
        </div>


        <div className="border p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Gravity Boots</h3>
          <p className="text-muted-foreground">Walk on any surface. The world is your floor.</p>
        </div>


        <div className="border p-6 rounded-lg shadow-sm">
          <h3 className="text-xl font-semibold mb-2">Chrono Watch</h3>
          <p className="text-muted-foreground">Master time itself with this elegant timepiece.</p>
        </div>

        
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <ProductHighlights />
      </main>
      <Footer />
    </div>
  );
}