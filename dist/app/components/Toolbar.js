"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import QuickLink from './QuickLink';
import styles from './Toolbar.module.css';
import { quickLinks } from '@/utils/navOptions';
export default function Toolbar() {
    return (_jsx("nav", { className: styles.quickLinkContainer, children: quickLinks.map((link) => (_jsx(QuickLink, { label: link.label, onclick: link.onclick, title: link.title }, link.label))) }));
}
