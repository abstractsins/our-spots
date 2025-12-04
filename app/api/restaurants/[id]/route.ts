import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

// Use a cached global PrismaClient to avoid exhausting connections in dev/hot-reload
declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: any;
}

const prisma: any = global.__prismaClient ?? new (PrismaClient as any)({});
if (!global.__prismaClient) global.__prismaClient = prisma;

// * -------------------- GET -------------------- //
// Fetch restaurant by ID
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    console.log('Fetching restaurant with id:', id);
    
    const restaurant = await prisma.restaurant.findUnique({ where: { id } });
    console.log('Query result:', restaurant);
    
    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }
    
    return NextResponse.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    return NextResponse.json({ error: `Failed to fetch restaurant: ${error instanceof Error ? error.message : String(error)}` }, { status: 500 });
  }
}

// * -------------------- PUT -------------------- //
// Update restaurant by ID  
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, cuisine, neighborhood, address, phone, rating, comments } = body;

    // Check if restaurant exists
    const existing = await prisma.restaurant.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    // Update restaurant (all fields optional for PATCH-like behavior, but strict for PUT)
    const updatedRestaurant = await prisma.restaurant.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(cuisine !== undefined && { cuisine }),
        ...(neighborhood !== undefined && { neighborhood }),
        ...(address !== undefined && { address }),
        ...(phone !== undefined && { phone }),
        ...(rating !== undefined && { rating }),
        ...(comments !== undefined && { comments }),
      },
    });

    return NextResponse.json(updatedRestaurant);
  } catch (error) {
    console.error('Error updating restaurant:', error);
    return NextResponse.json({ error: 'Failed to update restaurant' }, { status: 500 });
  }
}
