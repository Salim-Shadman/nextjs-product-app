import { NextResponse } from 'next/server';
import { products } from '@/lib/data';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function GET() {

  return NextResponse.json(products);

}

export async function POST(request) {

  const session = await getServerSession(authOptions);

  if (!session) {

    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  }

  try {

    const newProduct = await request.json();

    if (!newProduct.name || !newProduct.description || !newProduct.price) {

        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });

    }

    newProduct.id = (products.length + 1).toString();
    products.push(newProduct);
    return NextResponse.json(newProduct, { status: 201 });

    
  } catch (error) {

    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    
  }
}