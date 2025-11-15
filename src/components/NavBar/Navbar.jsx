/** @format */

import React, { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";
import logo from "../../images/logo.svg";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar() {
  const [dropdown, setDropdown] = useState(false);

  const dropDownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
        setDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  function Mobile() {
    setDropdown((prev) => !prev);
  }
  return (
    <div className={styles.navbar} ref={dropDownRef}>
      <div className={styles.container1}>
        <img src={logo} alt='' />
        <ul>
          <li>Features</li>
          <li>Pricing</li>
          <li>Resources</li>
        </ul>
      </div>
      <div className={styles.button}>
        <button className={styles.login}>Login</button>
        <button className={styles.signup}>Sign Up</button>
      </div>

      <MenuIcon className={styles.menu} onClick={Mobile} />

      {dropdown && (
        <div className={styles.dropdown}>
          <div className={styles.ul}>
            {" "}
            <ul>
              <li>Features</li>
              <li>Pricing</li>
              <li>Resources</li>
            </ul>
          </div>
          <div className={styles.button2}>
            <button className={styles.login}>Login</button>
            <button className={styles.signup}>Sign Up</button>
          </div>
        </div>
      )}
    </div>
  );
}
