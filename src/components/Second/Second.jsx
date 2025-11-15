/** @format */

import React from "react";
import styles from "./style.module.css";

export default function Second() {
  return (
    <div className={styles.second}>
      <div className={styles.bg}>
        <div className={styles.bg2}>
          <input
            type='text'
            placeholder='shorten a link here...'
            name=''
            id=''
          />

          <button>Shorten It! </button>
        </div>
      </div>
    </div>
  );
}
