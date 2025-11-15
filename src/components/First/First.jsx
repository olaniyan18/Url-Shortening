/** @format */

import React from "react";
import styles from "./first.module.css";
import img from "../../images/illustration-working.svg";

export default function First() {
  return (
    <div className={styles.first}>
      <div className={styles.container}>
        <div>
          <h3> More than just shorter links</h3>
          <span>
            {" "}
            Build your brand’s recognition and get detailed insights on how your
            links are performing.
          </span>
        </div>
        <button type='button'> Get Started</button>
      </div>
      <img src={img} alt='' />
    </div>
  );
}
