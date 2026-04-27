import Image from "next/image"
import styles from "./profile.module.css"

export default function Profile() {
    return(
        <div className={styles.profile}>
            <div className={styles.profileTitle}>
                <h2>Your Name Here</h2>
                <p>
                    Intro text: Lorem ipsum dolor sit amet, consectetur adipiscing elit, <br />sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
                </p>
                <button className={styles.button}>
                    Get started
                </button>
            </div>
            <div className={styles.profileImage}>
                <Image className={styles.profileImg} src="/profile2.jpg" alt="profile image" width={400} height={300}/>
            </div>
        </div>
    )
}