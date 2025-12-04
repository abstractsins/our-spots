import { jsx as _jsx } from "react/jsx-runtime";
import styles from './QuickLink.module.css';
export default function QuickLink({ label, onclick, title }) {
    return (_jsx("div", { onClick: onclick, title: title, className: styles.quickLinkContainer, children: _jsx("span", { children: label }) }));
}
