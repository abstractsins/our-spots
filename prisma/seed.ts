// Simple seed script for development.
// Run with: `pnpm exec ts-node prisma/seed.ts` (require prisma client generated)

import { PrismaClient } from '@prisma/client';
import { createIdFromRestaurant } from '../utils/restaurantUtils';

// The generated Prisma client may have complex typings in this environment; cast to `any` for the seed script.
// The generated PrismaClient constructor requires a config argument in this setup, so cast the class to `any`
// and instantiate to avoid type errors in the seed script.
const prisma: any = new (PrismaClient as any)({});

//* ===== RESTAURANTS WITH CUISINES =========================== //

interface RestaurantSeedData {
  name: string;
  cuisine: string[];
  neighborhood?: string;
  address?: string;
  phone?: string;
  rating?: number;
  comments?: string[];
}

const restaurantsData: RestaurantSeedData[] = [
  {
    name: 'Italian Express',
    cuisine: ['italian', 'pizza', 'mexican'],
    neighborhood: 'Fairmount',
    address: '123 Main St',
    phone: '215-555-0101',
    rating: 4.5,
    comments: ['Great pizza', 'Great tortas'],
  },
  {
    name: 'Korea Taqueria',
    cuisine: ['fusion', 'korean', 'mexican'],
    neighborhood: 'South Philly',
    address: '456 Oak Ave',
    phone: '215-555-0202',
    rating: 4.2,
    comments: ['Great Wings'],
  },
  {
    name: 'Fishtown Diner',
    cuisine: ['diner', 'american'],
    neighborhood: 'Fishtown',
    address: '789 Pine Rd',
    phone: '215-555-0303',
    rating: 4.8,
    comments: ['Matt Likes Pancakes'],
  },
  {
    name: 'The Kite and Key',
    cuisine: ['gastropub', 'american'],
    neighborhood: 'Franklintown',
    address: '2789 Callowhill St',
    phone: '215-555-0404',
    rating: 4.5,
    comments: ['Firkins are great!'],
  },
  {
    name: 'Pancakes By Suzie',
    cuisine: ['breakfast', 'diner'],
    neighborhood: 'Bella Vista',
    address: '904 Fitzwater St',
    phone: '215-555-0505',
    rating: 4.7,
    comments: ['Don\'t get the eggs Benedict'],
  },
  {
    name: 'Pub & Kitchen',
    cuisine: ['gastropub', 'american'],
    neighborhood: 'Rittenhouse',
    address: '1922 Chestnut St',
    phone: '215-555-0606',
    rating: 4.6,
    comments: ['Happy hour burgers'],
  },
];

//* ===== SEED FUNCTION =========================== //

async function main() {
  console.log('Seeding restaurants and cuisines...');

  // Get all unique cuisine names from restaurant data
  const uniqueCuisines = Array.from(
    new Set(restaurantsData.flatMap(r => r.cuisine))
  );

  // Create or skip cuisines
  for (const cuisineName of uniqueCuisines) {
    const existing = await prisma.cuisine.findUnique({ where: { name: cuisineName } } as any);
    if (!existing) {
      await prisma.cuisine.create({ data: { name: cuisineName } });
      console.log(`Created cuisine: ${cuisineName}`);
    }
  }

  // Get all unique neighborhood names from restaurant data
  const uniqueNeighborhoods = Array.from(
    new Set(restaurantsData.map(r => r.neighborhood).filter((n): n is string => n !== undefined))
  );

  // Upsert neighborhoods (create or skip)
  for (const neighborhoodName of uniqueNeighborhoods) {
    const normalizedName = neighborhoodName.toLowerCase();
    await prisma.neighborhood.upsert({
      where: { name: normalizedName },
      update: {},
      create: { name: normalizedName },
    });
    console.log(`Created/verified neighborhood: ${normalizedName}`);
  }

  // Create or skip restaurants with cuisine and neighborhood connections
  for (const r of restaurantsData) {
    const id = createIdFromRestaurant({ name: r.name, cuisine: r.cuisine, neighborhood: r.neighborhood, address: r.address });
    const existing = await prisma.restaurant.findUnique({ where: { id } } as any);
    if (existing) {
      console.log(`Skipping existing: ${r.name} (${id})`);
      continue;
    }

    // Build neighborhood connection array
    const neighborhoodConnections = r.neighborhood 
      ? [{ name: r.neighborhood.toLowerCase() }]
      : [];

    await prisma.restaurant.create({
      data: {
        id,
        name: r.name,
        cuisine: {
          connect: r.cuisine.map(name => ({ name })),
        },
        neighborhood: neighborhoodConnections.length > 0
          ? { connect: neighborhoodConnections }
          : undefined,
        address: r.address ?? null,
        phone: r.phone ?? null,
        rating: r.rating ?? null,
        comments: r.comments ?? [],
      },
    });

    console.log(`Created: ${r.name} (${id})`);
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
