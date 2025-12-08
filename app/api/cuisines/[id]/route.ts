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
// Fetch cuisine by ID
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const cuisineId = parseInt(id, 10);

    if (isNaN(cuisineId)) {
      return NextResponse.json({ error: 'Invalid cuisine ID' }, { status: 400 });
    }

    const cuisine = await prisma.cuisine.findUnique({ where: { id: cuisineId } });

    if (!cuisine) {
      return NextResponse.json({ error: 'Cuisine not found' }, { status: 404 });
    }

    return NextResponse.json(cuisine);
  } catch (error) {
    console.error('Error fetching cuisine:', error);
    return NextResponse.json({ error: 'Failed to fetch cuisine' }, { status: 500 });
  }
}

// * -------------------- PUT -------------------- //
// Update cuisine by ID
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const cuisineId = parseInt(id, 10);
    const body = await request.json();
    const { name } = body;

    if (isNaN(cuisineId)) {
      return NextResponse.json({ error: 'Invalid cuisine ID' }, { status: 400 });
    }

    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid required field: name (string)' },
        { status: 400 }
      );
    }

    // Check if cuisine exists
    const existing = await prisma.cuisine.findUnique({ where: { id: cuisineId } });
    if (!existing) {
      return NextResponse.json({ error: 'Cuisine not found' }, { status: 404 });
    }

    // Check if new name already exists (and it's not the same cuisine)
    const normalizedName = name.toLowerCase();
    const nameExists = await prisma.cuisine.findUnique({ where: { name: normalizedName } });
    if (nameExists && nameExists.id !== cuisineId) {
      return NextResponse.json(
        { error: `Cuisine "${name}" already exists` },
        { status: 409 }
      );
    }

    // Update cuisine with displayName
    const updatedCuisine = await prisma.cuisine.update({
      where: { id: cuisineId },
      data: { name: normalizedName, displayName: name },
    });

    return NextResponse.json(updatedCuisine);
  } catch (error) {
    console.error('Error updating cuisine:', error);
    return NextResponse.json({ error: 'Failed to update cuisine' }, { status: 500 });
  }
}

// * -------------------- DELETE -------------------- //
// Delete cuisine by ID
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const cuisineId = parseInt(id, 10);

    if (isNaN(cuisineId)) {
      return NextResponse.json({ error: 'Invalid cuisine ID' }, { status: 400 });
    }

    // Check if cuisine exists
    const existing = await prisma.cuisine.findUnique({ where: { id: cuisineId } });
    if (!existing) {
      return NextResponse.json({ error: 'Cuisine not found' }, { status: 404 });
    }

    // Delete the cuisine
    const deletedCuisine = await prisma.cuisine.delete({ where: { id: cuisineId } });

    return NextResponse.json({ message: 'Cuisine deleted successfully', deleted: deletedCuisine });
  } catch (error) {
    console.error('Error deleting cuisine:', error);
    return NextResponse.json({ error: 'Failed to delete cuisine' }, { status: 500 });
  }
}
