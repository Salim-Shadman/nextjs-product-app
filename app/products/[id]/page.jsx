import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

async function getProductDetails(id) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/products/${id}`, {

    cache: 'no-store',

  });


  if (!res.ok) {

    throw new Error('Failed to fetch product details');

  }

  return res.json();

}



export default async function ProductDetailsPage({ params }) {

  const product = await getProductDetails(params.id);

  return (
    <div className="flex flex-col min-h-screen">

      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">

        <div className="max-w-2xl mx-auto border p-8 rounded-lg shadow-sm bg-card text-card-foreground">
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-muted-foreground text-lg mb-6">{product.description}</p>
          <p className="text-3xl font-extrabold text-primary">${product.price}</p>


          <Button asChild className="mt-8">
             <Link href="/products">← Back to Products</Link>
          </Button>


        </div>
        
      </main>
      <Footer />
    </div>
  );
}