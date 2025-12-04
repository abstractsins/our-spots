// Simple seed script for development.
// Run with: `pnpm exec ts-node prisma/seed.ts` (require prisma client generated)
import { PrismaClient } from '../app/generated/prisma/client';
import { createIdFromRestaurant } from '../utils/restaurantUtils';
// The generated Prisma client may have complex typings in this environment; cast to `any` for the seed script.
// The generated PrismaClient constructor requires a config argument in this setup, so cast the class to `any`
// and instantiate to avoid type errors in the seed script.
const prisma = new PrismaClient();
const restaurantsData = [
    {
        name: 'Il Forno Classic',
        cuisine: ['Italian'],
        neighborhood: 'South Philly',
        address: '123 Main St',
        phone: '215-555-0101',
        rating: 4.5,
        comments: ['Great pizza', 'Cozy place'],
    },
    {
        name: 'Sakura Garden',
        cuisine: ['Japanese', 'Sushi'],
        neighborhood: 'Fairmount',
        address: '456 Oak Ave',
        phone: '215-555-0202',
        rating: 4.2,
        comments: ['Fresh fish', 'Friendly staff'],
    },
    {
        name: 'Cantina Sol',
        cuisine: ['Mexican'],
        neighborhood: 'Fishtown',
        address: '789 Pine Rd',
        phone: '215-555-0303',
        rating: 4.8,
        comments: ['Tasty tacos', 'Great margaritas'],
    },
];
async function main() {
    var _a;
    console.log('Seeding restaurants...');
    for (const r of restaurantsData) {
        const id = createIdFromRestaurant(r);
        const existing = await prisma.restaurant.findUnique({ where: { id } });
        if (existing) {
            console.log(`Skipping existing: ${r.name} (${id})`);
            continue;
        }
        await prisma.restaurant.create({
            data: {
                id,
                name: r.name,
                cuisine: r.cuisine,
                neighborhood: r.neighborhood,
                address: r.address,
                phone: r.phone,
                rating: r.rating,
                comments: (_a = r.comments) !== null && _a !== void 0 ? _a : [],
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
