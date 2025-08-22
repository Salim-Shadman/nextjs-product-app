'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';


export default function AddProductPage() {

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {

    e.preventDefault();
    setIsLoading(true);

    const promise = () => new Promise(async (resolve, reject) => {

      const res = await fetch('/api/products', {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, description, price: parseFloat(price) }),

      });

      if (res.ok) {

        resolve(await res.json());

      } else {

        reject('Failed to add product');

      }

    });


    toast.promise(promise(), {

      loading: 'Adding new product...',
      success: (data) => {

        router.push('/products');
        return `${data.name} has been added successfully!`;

      },

      error: (err) => {
        setIsLoading(false);
        return `Error: ${err}`;
      },

    });

  };


  return (
    <div className="flex flex-col min-h-screen">

      <Navbar />

      <main className="flex-grow container mx-auto px-4 py-8">
        
        <Card className="max-w-xl mx-auto">

          <CardHeader>
            <CardTitle className="text-center text-2xl">Add a New Product</CardTitle>
          </CardHeader>


          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Quantum Laptop" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the product..." required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="price">Price</Label>
                <Input id="price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="2499.99" required />
              </div>

              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Adding...' : 'Add Product'}
              </Button>

            </form>

          </CardContent>
        </Card>

      </main>


      <Footer />
    </div>
  );
}