import Link from 'next/link';


import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';


async function getProducts() {

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/products`, {
    cache: 'no-store',
  });

  if (!res.ok) {

    throw new Error('Failed to fetch products');

  }

  return res.json();

}

export default async function ProductsPage() {

  const products = await getProducts();

  return (
    <div className="flex flex-col min-h-screen">

      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-8">

        <h1 className="text-4xl font-bold tracking-tight text-center mb-10">Our Products</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="flex flex-col">

              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription className="text-lg font-semibold text-primary pt-2">${product.price}</CardDescription>
              </CardHeader>

              <CardContent className="flex-grow">
                <p>{product.description}</p>
              </CardContent>


              <CardFooter>
                <Button asChild className="w-full">
                  <Link href={`/products/${product.id}`}>View Details</Link>
                </Button>
              </CardFooter>

              
            </Card>
          ))}
        </div>

      </main>
      <Footer />
    </div>
  );
}