import { NextResponse } from 'next/server';
import { createIdFromRestaurant } from '@/utils/restaurantUtils';
export async function GET() {
    try {
        // Sample data; generate deterministic ids from other fields
        const base = [
            {
                name: 'Restaurant One',
                neighborhood: 'South Philly',
                address: '123 Main St',
                cuisine: ['Italian'],
                rating: 4.5,
            },
            {
                name: 'Restaurant Two',
                neighborhood: 'Fairmount',
                address: '456 Oak Ave',
                cuisine: ['Asian'],
                rating: 4.2,
            },
            {
                name: 'Restaurant Three',
                neighborhood: 'Fishtown',
                address: '789 Pine Rd',
                cuisine: ['Mexican'],
                rating: 4.8,
            },
        ];
        const restaurants = base.map((r) => (Object.assign(Object.assign({}, r), { id: createIdFromRestaurant(r) })));
        return NextResponse.json(restaurants);
    }
    catch (error) {
        console.error('Error fetching restaurants:', error);
        return NextResponse.json({ error: 'Failed to fetch restaurants' }, { status: 500 });
    }
}
