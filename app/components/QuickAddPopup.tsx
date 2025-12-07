import styles from './QuickAddPopup.module.css';
import CloseButton from './CloseButton';
import { useQuickAdd } from '@/app/context/QuickAddContext';

export default function QuickAddPopup() {
    const { setShowQuickAddPopup } = useQuickAdd();

    return (
        <div className={styles.popupWrapper}>
            <div className={styles.popupBody}>
                <CloseButton onClick={() => setShowQuickAddPopup(false)} />
                <h2 className={styles.popupTitle}>Quick Add Restaurant</h2>

                <form className={styles.popupForm}>
                    <label className={styles.formLabel}>
                        Restaurant Name:
                        <input type="text" className={styles.popupInput} />
                    </label>
                </form>
            </div>
        </div>
    );
}