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
// Fetch neighborhood by ID
export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const neighborhoodId = parseInt(id, 10);

    if (isNaN(neighborhoodId)) {
      return NextResponse.json({ error: 'Invalid neighborhood ID' }, { status: 400 });
    }

    const neighborhood = await prisma.neighborhood.findUnique({ where: { id: neighborhoodId } });

    if (!neighborhood) {
      return NextResponse.json({ error: 'Neighborhood not found' }, { status: 404 });
    }

    return NextResponse.json(neighborhood);
  } catch (error) {
    console.error('Error fetching neighborhood:', error);
    return NextResponse.json({ error: 'Failed to fetch neighborhood' }, { status: 500 });
  }
}

// * -------------------- PUT -------------------- //
// Update neighborhood by ID
export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const neighborhoodId = parseInt(id, 10);
    const body = await request.json();
    const { name } = body;

    if (isNaN(neighborhoodId)) {
      return NextResponse.json({ error: 'Invalid neighborhood ID' }, { status: 400 });
    }

    if (!name || typeof name !== 'string') {
      return NextResponse.json(
        { error: 'Missing or invalid required field: name (string)' },
        { status: 400 }
      );
    }

    // Check if neighborhood exists
    const existing = await prisma.neighborhood.findUnique({ where: { id: neighborhoodId } });
    if (!existing) {
      return NextResponse.json({ error: 'Neighborhood not found' }, { status: 404 });
    }

    // Check if new name already exists (case-insensitive, and it's not the same neighborhood)
    const normalizedName = name.toLowerCase();
    const nameExists = await prisma.neighborhood.findUnique({ where: { name: normalizedName } });
    if (nameExists && nameExists.id !== neighborhoodId) {
      return NextResponse.json(
        { error: `Neighborhood "${name}" already exists` },
        { status: 409 }
      );
    }

    // Update neighborhood with displayName
    const updatedNeighborhood = await prisma.neighborhood.update({
      where: { id: neighborhoodId },
      data: { name: normalizedName, displayName: name },
    });

    return NextResponse.json(updatedNeighborhood);
  } catch (error) {
    console.error('Error updating neighborhood:', error);
    return NextResponse.json({ error: 'Failed to update neighborhood' }, { status: 500 });
  }
}

// * -------------------- DELETE -------------------- //
// Delete neighborhood by ID
export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const neighborhoodId = parseInt(id, 10);

    if (isNaN(neighborhoodId)) {
      return NextResponse.json({ error: 'Invalid neighborhood ID' }, { status: 400 });
    }

    // Check if neighborhood exists
    const existing = await prisma.neighborhood.findUnique({ where: { id: neighborhoodId } });
    if (!existing) {
      return NextResponse.json({ error: 'Neighborhood not found' }, { status: 404 });
    }

    // Delete neighborhood
    const deletedNeighborhood = await prisma.neighborhood.delete({
      where: { id: neighborhoodId },
    });

    return NextResponse.json(deletedNeighborhood);
  } catch (error) {
    console.error('Error deleting neighborhood:', error);
    return NextResponse.json({ error: 'Failed to delete neighborhood' }, { status: 500 });
  }
}
