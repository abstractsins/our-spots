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
// Fetch all cuisines
export async function GET() {
  try {
    const cuisines = await prisma.cuisine.findMany();
    return NextResponse.json(cuisines);
  } catch (error) {
    console.error('Error fetching cuisines from DB:', error);
    return NextResponse.json({ error: 'Failed to fetch cuisines' }, { status: 500 });
  }
}

// * -------------------- POST -------------------- //
// Create a new cuisine
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name } = body;

    // Validate required fields
    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid required field: name (string)' },
        { status: 400 }
      );
    }

    // Check if cuisine already exists
    const normalizedName = name.toLowerCase();
    const existing = await prisma.cuisine.findUnique({ where: { name: normalizedName } });
    if (existing) {
      return NextResponse.json(
        { error: `Cuisine "${name}" already exists` },
        { status: 409 }
      );
    }

    // Create new cuisine with displayName
    const newCuisine = await prisma.cuisine.create({
      data: {
        name: normalizedName,
        displayName: name,
      },
    });

    return NextResponse.json(newCuisine, { status: 201 });
  } catch (error) {
    console.error('Error creating cuisine:', error);
    return NextResponse.json({ error: 'Failed to create cuisine' }, { status: 500 });
  }
}
