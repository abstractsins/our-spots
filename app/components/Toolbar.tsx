"use client";

import QuickLink from './QuickLink';
import styles from './Toolbar.module.css';
import { quickLinks } from '@/utils/navOptions';
import { useAppContext } from '@/app/context/AppContext';

export default function Toolbar() {
    const { setShowQuickAddPopup } = useAppContext();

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