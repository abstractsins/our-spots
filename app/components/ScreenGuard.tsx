"use client";

import styles from './ScreenGuard.module.css';
import { useAppContext } from '@/app/context/AppContext';

export default function ScreenGuard() {
    const { showQuickAddPopup } = useAppContext();
    return <div className={`${styles.wrapper} ${showQuickAddPopup ? styles.blur : ''}`}></div>;
}