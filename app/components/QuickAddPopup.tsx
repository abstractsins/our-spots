import styles from './QuickAddPopup.module.css';
import CloseButton from './CloseButton';
import { useAppContext } from '@/app/context/AppContext';
import Select from 'react-select';

export default function QuickAddPopup() {
    const { setShowQuickAddPopup } = useAppContext();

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

                    <label className={styles.formLabel}>
                        Neighborhood:
                        <Select
                            className={styles.popupInput}
                            options={[]}
                        />
                    </label>

                    <label className={styles.formLabel}>
                        Cuisine:
                        <Select
                            className={styles.popupInput}
                            options={[]}
                        />
                    </label>

                    {/* Footer with buttons */}
                    <div className={styles.popupFooter}>
                        <button
                            type="button"
                            className={styles.popupButton}
                            onClick={() => setShowQuickAddPopup(false)}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={styles.popupButton}
                        >
                            Add Restaurant
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}