import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { createIdFromRestaurant } from '@/utils/restaurantUtils';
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
// Fetch all restaurants
export async function GET() {
  try {
    const restaurants = await prisma.restaurant.findMany({
      include: { cuisine: true, neighborhood: true },
    });
    return NextResponse.json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants from DB:', error);
    return NextResponse.json({ error: 'Failed to fetch restaurants' }, { status: 500 });
  }
}

// * -------------------- POST -------------------- //
// Create a new restaurant
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, cuisine, neighborhood, address, phone, rating, comments } = body;

    // Validate required fields
    if (!name || !cuisine || !Array.isArray(cuisine) || cuisine.length === 0) {
      return NextResponse.json(
        { error: 'Missing or invalid required fields: name (string) and cuisine (non-empty array)' },
        { status: 400 }
      );
    }

    // Generate deterministic ID from restaurant data
    const id = createIdFromRestaurant({ name, cuisine, neighborhood, address });

    // Check if restaurant already exists
    const existing = await prisma.restaurant.findUnique({ where: { id } });
    if (existing) {
      return NextResponse.json(
        { error: `Restaurant with id "${id}" already exists` },
        { status: 409 }
      );
    }

    // Create missing cuisines
    const normalizedCuisines = cuisine.map((c: string) => c.toLowerCase());
    for (let i = 0; i < normalizedCuisines.length; i++) {
      await prisma.cuisine.upsert({
        where: { name: normalizedCuisines[i] },
        update: { displayName: cuisine[i] },
        create: { name: normalizedCuisines[i], displayName: cuisine[i] },
      });
    }

    // Create missing neighborhood if provided
    let neighborhoodConnections: { name: string }[] = [];
    if (neighborhood && typeof neighborhood === 'string') {
      const normalizedNeighborhood = neighborhood.toLowerCase();
      await prisma.neighborhood.upsert({
        where: { name: normalizedNeighborhood },
        update: { displayName: neighborhood },
        create: { name: normalizedNeighborhood, displayName: neighborhood },
      });
      neighborhoodConnections = [{ name: normalizedNeighborhood }];
    }

    // Create new restaurant
    const newRestaurant = await prisma.restaurant.create({
      data: {
        id,
        name,
        cuisine: {
          connect: normalizedCuisines.map((name: string) => ({ name })),
        },
        neighborhood: neighborhoodConnections.length > 0
          ? { connect: neighborhoodConnections }
          : undefined,
        address: address || null,
        phone: phone || null,
        rating: rating || null,
        comments: comments || [],
      },
      include: { cuisine: true, neighborhood: true },
    });

    return NextResponse.json(newRestaurant, { status: 201 });
  } catch (error) {
    console.error('Error creating restaurant:', error);
    return NextResponse.json({ error: 'Failed to create restaurant' }, { status: 500 });
  }
}
