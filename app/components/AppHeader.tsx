import styles from './AppHeader.module.css';

export default function AppHeader() {
    return (
        <header className={styles.headerContainer}>
            <h1 className={styles.title}>Our Spots</h1>
            <p className={styles.subtitle}>A Guide for Eating Out</p>
        </header>
    );
}