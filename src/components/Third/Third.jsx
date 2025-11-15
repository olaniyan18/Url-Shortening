/** @format */

import React from "react";
import styles from "./style.module.css";
import img1 from "../../images/icon-brand-recognition.svg";
import img2 from "../../images/icon-detailed-records.svg";
import img3 from "../../images/icon-fully-customizable.svg";

export default function Third() {
  return (
    <div className={styles.third}>
      <div className={styles.container1}>
        <h3>Advanced Statistics</h3>
        <span>
          Track how your links are performing across the web with our advanced
          statistics dashboard.
        </span>
      </div>
      <div className={styles.hr}>
        <div className={styles.container2}>
          <div className={styles.div1}>
            <div className={styles.img}>
              {" "}
              <img src={img1} alt='' />
            </div>
            <h3>Brand Recognition</h3>
            <span>
              Boost your brand recognition with each click. Generic links don’t
              mean a thing. Branded links help instil confidence in your
              content.
            </span>
          </div>
          <div className={styles.div2}>
            <div className={styles.img}>
              <img src={img2} alt='' />
            </div>
            <h3> Detailed Records</h3>
            <span>
              Gain insights into who is clicking your links. Knowing when and
              where people engage with your content helps inform better
              decisions.
            </span>
          </div>
          <div className={styles.div3}>
            <div className={styles.img}>
              <img src={img3} alt='' />
            </div>
            <h3>Fully Customizable</h3>
            <span>
              {" "}
              Improve brand awareness and content discoverability through
              customizable links, supercharging audience engagement.
            </span>
          </div>
        </div>{" "}
        <div className={styles.line}>
          {" "}
          <hr />
        </div>
      </div>
    </div>
  );
}
