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
    cuisine: ['Italian', 'Pizza', 'Mexican'],
    neighborhood: 'Fairmount',
    address: '123 Main St',
    phone: '215-555-0101',
    rating: 4.5,
    comments: ['Great pizza', 'Great tortas'],
  },
  {
    name: 'Korea Taqueria',
    cuisine: ['Fusion', 'Korean', 'Mexican'],
    neighborhood: 'South Philly',
    address: '456 Oak Ave',
    phone: '215-555-0202',
    rating: 4.2,
    comments: ['Great Wings'],
  },
  {
    name: 'Fishtown Diner',
    cuisine: ['Diner', 'American'],
    neighborhood: 'Fishtown',
    address: '789 Pine Rd',
    phone: '215-555-0303',
    rating: 4.8,
    comments: ['Matt Likes Pancakes'],
  },
  {
    name: 'The Kite and Key',
    cuisine: ['Gastropub', 'American'],
    neighborhood: 'Franklintown',
    address: '2789 Callowhill St',
    phone: '215-555-0404',
    rating: 4.5,
    comments: ['Firkins are great!'],
  },
  {
    name: 'Pancakes By Suzie',
    cuisine: ['Breakfast', 'Diner'],
    neighborhood: 'Bella Vista',
    address: '904 Fitzwater St',
    phone: '215-555-0505',
    rating: 4.7,
    comments: ['Don\'t get the eggs Benedict'],
  },
  {
    name: 'Pub & Kitchen',
    cuisine: ['Gastropub', 'American'],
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

  // Upsert cuisines (create or skip)
  for (const cuisineName of uniqueCuisines) {
    const normalizedName = cuisineName.toLowerCase();
    await prisma.cuisine.upsert({
      where: { name: normalizedName },
      update: { displayName: cuisineName },
      create: { name: normalizedName, displayName: cuisineName },
    });
    console.log(`Created/verified cuisine: ${cuisineName}`);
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
      update: { displayName: neighborhoodName },
      create: { name: normalizedName, displayName: neighborhoodName },
    });
    console.log(`Created/verified neighborhood: ${neighborhoodName}`);
  }

  // Create or skip restaurants with cuisine and neighborhood connections
  for (const restaurantData of restaurantsData) {
    const id = createIdFromRestaurant({
      name: restaurantData.name,
      cuisine: restaurantData.cuisine,
      neighborhood: restaurantData.neighborhood,
      address: restaurantData.address
    });

    const existing = await prisma.restaurant.findUnique({ where: { id } } as any);
    if (existing) {
      console.log(`Skipping existing: ${restaurantData.name} (${id})`);
      continue;
    }

    // Build cuisine connections (lowercase for lookup)
    const cuisineConnections = restaurantData.cuisine.map(cuisineName => ({
      name: cuisineName.toLowerCase()
    }));

    // Build neighborhood connections (lowercase for lookup)
    const neighborhoodConnections = restaurantData.neighborhood
      ? [{ name: restaurantData.neighborhood.toLowerCase() }]
      : [];

    await prisma.restaurant.create({
      data: {
        id,
        name: restaurantData.name,
        cuisine: {
          connect: cuisineConnections,
        },
        neighborhood: neighborhoodConnections.length > 0
          ? { connect: neighborhoodConnections }
          : undefined,
        address: restaurantData.address ?? null,
        phone: restaurantData.phone ?? null,
        rating: restaurantData.rating ?? null,
        comments: restaurantData.comments ?? [],
      },
    });

    console.log(`Created: ${restaurantData.name} (${id})`);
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
