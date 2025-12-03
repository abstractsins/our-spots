"use client";

import { useEffect, useState } from 'react';
import styles from './page.module.css';

export default function Home() {

    const [restaurantList, setRestaurantList] = useState<string>();

    const fetchRestaurantData = async () => {
        fetch('/api/restaurants')
            .then((res) => res.json())
            .then((data) => {
                // Process and set restaurant data
                console.log(data);
                setRestaurantList(JSON.stringify(data));
            })
            .catch((error) => {
                console.error('Error fetching restaurant data:', error);
            });
    }

    useEffect(() => {
        fetchRestaurantData();
    }, []);

    return (
        <div className={styles.appBody}>
            <h1>APP BODY</h1>
            <pre>{restaurantList}</pre>
        </div>
    );
}