"use client";

import QuickLink from './QuickLink';
import styles from './Toolbar.module.css';
import { quickLinks } from '@/utils/navOptions';
import { useQuickAdd } from '@/app/context/QuickAddContext';

export default function Toolbar() {
    const { setShowQuickAddPopup } = useQuickAdd();

    return (
        <nav className={styles.quickLinkContainer}>
            {quickLinks.map((link) => {
                const linkProps = link.label === "Quick Add"
                    ? { ...link, onclick: () => setShowQuickAddPopup(true) }
                    : link;
                return (
                    <QuickLink
                        key={link.label}
                        label={linkProps.label}
                        onclick={linkProps.onclick}
                        title={linkProps.title}
                    />
                );
            })}
        </nav>
    );
}