import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// Use a cached global PrismaClient to avoid exhausting connections in dev/hot-reload
declare global {
  // eslint-disable-next-line no-var
  var __prismaClient: any;
  // eslint-disable-next-line no-var
  var __pgPool: Pool | undefined;
}

if (!global.__pgPool) {
  global.__pgPool = new Pool({ connectionString: process.env.DATABASE_URL });
}
const adapter = new PrismaPg(global.__pgPool);
const prisma: any = global.__prismaClient ?? new (PrismaClient as any)({ adapter });
if (!global.__prismaClient) global.__prismaClient = prisma;

// * -------------------- GET -------------------- //
// Fetch restaurant by ID
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    console.log('Fetching restaurant with id:', id);
    
    const restaurant = await prisma.restaurant.findUnique({ 
      where: { id },
      include: { cuisine: true, neighborhood: true },
    });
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

    // Handle cuisine array: create missing ones, then connect all
    let cuisineConnections: { name: string }[] | undefined = undefined;
    if (cuisine !== undefined && Array.isArray(cuisine)) {
      // Create missing cuisines
      const normalizedCuisines = cuisine.map((c: string) => c.toLowerCase());
      for (let i = 0; i < normalizedCuisines.length; i++) {
        await prisma.cuisine.upsert({
          where: { name: normalizedCuisines[i] },
          update: { displayName: cuisine[i] },
          create: { name: normalizedCuisines[i], displayName: cuisine[i] },
        });
      }
      // Now connect them
      cuisineConnections = normalizedCuisines.map((name: string) => ({ name }));
    }

    // Handle neighborhood: create missing one, then connect
    let neighborhoodConnections: { name: string }[] | undefined = undefined;
    if (neighborhood !== undefined) {
      if (neighborhood === null || neighborhood === '') {
        neighborhoodConnections = []; // Explicitly clear neighborhoods
      } else if (typeof neighborhood === 'string') {
        const normalizedNeighborhood = neighborhood.toLowerCase();
        await prisma.neighborhood.upsert({
          where: { name: normalizedNeighborhood },
          update: { displayName: neighborhood },
          create: { name: normalizedNeighborhood, displayName: neighborhood },
        });
        neighborhoodConnections = [{ name: normalizedNeighborhood }];
      }
    }

    // Update restaurant (all fields optional for PATCH-like behavior, but strict for PUT)
    const updatedRestaurant = await prisma.restaurant.update({
      where: { id },
      data: {
        ...(name !== undefined && { name }),
        ...(cuisineConnections && {
          cuisine: {
            set: cuisineConnections,
          },
        }),
        ...(neighborhoodConnections !== undefined && {
          neighborhood: {
            set: neighborhoodConnections,
          },
        }),
        ...(address !== undefined && { address }),
        ...(phone !== undefined && { phone }),
        ...(rating !== undefined && { rating }),
        ...(comments !== undefined && { comments }),
      },
      include: { cuisine: true, neighborhood: true },
    });

    return NextResponse.json(updatedRestaurant);
  } catch (error) {
    console.error('Error updating restaurant:', error);
    return NextResponse.json({ error: 'Failed to update restaurant' }, { status: 500 });
  }
}

// * -------------------- DELETE -------------------- //
// Delete restaurant by ID
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    console.log('Deleting restaurant with id:', id);

    // Check if restaurant exists
    const existing = await prisma.restaurant.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    // Delete the restaurant
    const deletedRestaurant = await prisma.restaurant.delete({ where: { id } });
    
    return NextResponse.json({ message: 'Restaurant deleted successfully', deleted: deletedRestaurant });
  } catch (error) {
    console.error('Error deleting restaurant:', error);
    return NextResponse.json({ error: 'Failed to delete restaurant' }, { status: 500 });
  }
}
