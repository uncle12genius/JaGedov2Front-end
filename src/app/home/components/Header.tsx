import * as React from 'react';
import Image from 'next/image';
import JapageologoV2 from '@public/Japageo logowith11-01.png';
import styles from '@/app/home/main.module.css';


const LandingHeader: React.FC = () => {
    return (
        <header className={styles.header__container}>
            <div className={styles.logo}>
                <Image src={JapageologoV2} alt="Isomorphic" className={styles.dark_invert} />
            </div>
            <div className={styles.nav}>
                <li>
                    <a href="/home">Home</a>
                </li>
                <li>
                    <a href="/about">About</a>
                </li>
                <li>
                    <a href="/signup">Sign Up</a>
                </li>
                <li>
                    <a href="/signin">Login</a>
                </li>
            </div>
        </header>
    )
};

export default LandingHeader;
