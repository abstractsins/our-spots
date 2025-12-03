import styles from './QuickLink.module.css';

interface Props {
    label: string;
    onclick: () => void;
    title?: string;
}

export default function QuickLink({ label, onclick, title }: Props) {
    return (
        <div onClick={onclick} title={title} className={styles.quickLinkContainer}>
            <span>{label}</span>
        </div>
    );
}