"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import styles from './page.module.css';
export default function Home() {
    const [restaurantList, setRestaurantList] = useState();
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
    };
    useEffect(() => {
        fetchRestaurantData();
    }, []);
    return (_jsxs("div", { className: styles.appBody, children: [_jsx("h1", { children: "APP BODY" }), _jsx("pre", { children: restaurantList })] }));
}
