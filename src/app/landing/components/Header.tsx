import * as React from 'react';
import Image from 'next/image';
import JapageologoV2 from '@public/Japageologo.png';
import styles from '@/app/landing/main.module.css';

const LandingHeader: React.FC = () => {
  return (
    <header className={styles.header__container}>
      <div className={styles.logo}>
        <Image src={JapageologoV2} alt="JaGedo" className={styles.dark_invert} />
      </div>
      <div className="flex gap-4 items-right md:space-x-4">
        <button className="bg-blue-800 text-white text-sm font-bold py-1 px-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg md:py-2 md:px-6 md:text-base">
          <a href="/signin"> Login</a>
        </button>
        <button className="bg-blue-800 text-white text-sm font-bold py-1 px-3 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg md:py-2 md:px-6 md:text-base">
          <a href="/signup"> Sign Up</a>
        </button>
      </div>
    </header>
  )
};

export default LandingHeader;
