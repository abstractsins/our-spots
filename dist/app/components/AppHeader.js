import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import styles from './AppHeader.module.css';
export default function AppHeader() {
    return (_jsxs("header", { className: styles.headerContainer, children: [_jsx("h1", { className: styles.title, children: "Our Spots" }), _jsx("p", { className: styles.subtitle, children: "A Guide for Eating Out" })] }));
}
