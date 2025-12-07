import styles from './CloseButton.module.css';

interface Props {
    onClick: () => void;
}

export default function CloseButton({ onClick }: Props) {
    return (
        <button
            onClick={onClick}
            className={styles.closeButton}
            aria-label="Close"
        >
            ✕
        </button>
    );
}
