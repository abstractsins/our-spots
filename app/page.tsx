"use client";

import { useEffect, useState } from 'react';
import styles from './page.module.css';
import QuickAddPopup from './components/QuickAddPopup';
import { useQuickAdd } from './context/QuickAddContext';

export default function Home() {

    const { showQuickAddPopup } = useQuickAdd();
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
        <div className={styles.body}>
            <div className={styles.appBody}>

                {showQuickAddPopup && <QuickAddPopup />}

                <h1>APP BODY</h1>
                <pre>{JSON.stringify(JSON.parse(restaurantList || '{}'), null, 2)}</pre>
            </div>
        </div>
    );
}