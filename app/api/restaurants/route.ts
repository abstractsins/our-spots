import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // TODO: Replace with your actual data source (database, API, etc.)
    const restaurants = [
      {
        id: 1,
        name: 'Restaurant One',
        location: '123 Main St',
        cuisine: 'Italian',
        rating: 4.5,
      },
      {
        id: 2,
        name: 'Restaurant Two',
        location: '456 Oak Ave',
        cuisine: 'Asian',
        rating: 4.2,
      },
      {
        id: 3,
        name: 'Restaurant Three',
        location: '789 Pine Rd',
        cuisine: 'Mexican',
        rating: 4.8,
      },
    ];

    return NextResponse.json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    );
  }
}
