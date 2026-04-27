'use client'
import Link from "next/link";
import styles from "./navbar.module.css"
import { FaLinkedin, FaBehance, FaTwitter } from "react-icons/fa";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    return(
        <nav className={styles.main}>
            <div className={styles.menuBar} onClick={()=> setOpen(!open)}>☰</div>
            <ul className={`${styles.sub} ${open ? styles.show : ""}`}>
                <li><Link href="/" className={styles.link}>Home</Link></li>
                <li><Link href="#" className={styles.link}>Case Studies</Link></li>
                <li><Link href="#" className={styles.link}>Testimonials</Link></li>
                <li><Link href="#" className={styles.link}>Recent work</Link></li>
                <li><Link href="#" className={styles.link}>Get In Touch</Link></li>
                <span className={styles.icon}>
                    <FaLinkedin className={styles.subIcon} />
                    <FaBehance className={styles.subIcon} />
                    <FaTwitter className={styles.subIcon} />
                </span>
            </ul>
        </nav>
    )

}