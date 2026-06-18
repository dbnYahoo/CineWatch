"use client";
import styles from "./navbar.module.css";
import Link from "next/link";

export default function Navbar() {

  return (
    <nav className={`navbar navbar-expand ${styles.navbar}`}>
      <div className="container">

        <div className="d-flex gap-3">
            <ul>
              <li><Link href="/">Ma liste</Link></li>
              <li><Link href="/recherche">Rechercher</Link></li>
            </ul>
        </div>
      </div>
    </nav>
  );
}