"use client";

import QuickLink from './QuickLink';
import styles from './Toolbar.module.css';
import { quickLinks } from '@/utils/navOptions';

export default function Toolbar() {
    return (
        <nav className={styles.quickLinkContainer}>
            {quickLinks.map((link) => (
                <QuickLink
                    key={link.label}
                    label={link.label}
                    onclick={link.onclick}
                    title={link.title}
                />
            ))}
        </nav>
    );
}