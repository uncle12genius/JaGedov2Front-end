import React from 'react';
import Image from 'next/image';
import Foreman from '@public/icons/Foreman.png';
import Helmet from '@public/icons/Helmet.jpg';
import Reflector from '@public/icons/Reflector.jpg';
import Toolbox from '@public/icons/Toolbox.jpg';
import Wrench from '@public/icons/Wrench.jpg';
import Crane from '@public/icons/Crane.png';
import Engineer from '@public/icons/Engineer.png';
import ShoppingCart from '@public/icons/Shopping cart.png';

import styles from '@/app/landing/main.module.css';
import LandingHeader from './components/Header';
import LandingFooter from './components/Footer';
import ResponsiveInfographics from './components/ResponsiveInfographics';
import Link from 'next/link';
import { routes } from '@/config/routes';

const HomePage: React.FC = () => {
  return (
    <>
      <main className={styles.main__container}>
        <LandingHeader />
        <section className="w-screen justify-items-center my-6 py-10 bg-blue-900">

          {/* <div className='w-full flex justify-items-center align-items-center'>
          
          </div> */}
            <h4 className='text-md text-white text-center'>Construct with a Builder near you!</h4>
          <div className={styles.main__container_provider_tags}>

            <div className={styles.workTag}>
              <div className={styles.logoIconSkill}>
                <a href={routes.signIn}>

                  <Image src={Wrench} alt="Fundi" className="dark:invert" />
                </a>
              </div>
              <Link href={routes.signIn}>
                <span className={styles.btn}>Fundi</span>
              </Link>
            </div>

            <div className={styles.workTag}>
              <div className={styles.logoIconSkill}>
                <a href={routes.signIn}>
                  <Image
                    src={Reflector}
                    alt="Professional"
                    className="dark:invert"
                  />
                </a>
              </div>
              <Link href={routes.signIn}>
                <button className={styles.btn}>Professional</button>
              </Link>
            </div>
            <div className={styles.workTag}>
              <div className={styles.logoIconSkill}>
                <a href={routes.signIn}>
                  <Image
                    src={Toolbox}
                    alt="Hardware"
                    className="dark:invert"
                  />
                </a>
              </div>
              <Link href={routes.signIn}>
                <button className={styles.btn}>Hardware</button>
              </Link>
            </div>
            <div className={styles.workTag}>
              <div className={styles.logoIconSkill}>
                <a href={routes.signIn}>
                  <Image src={Helmet} alt="Contractor" className="dark:invert" />
                </a>
              </div>
              <Link href={routes.signIn}>
                <button className={styles.btn}>Contractor</button>
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.main__container_work}>

          <div className='text-md text-grey-600 my-0'>
            <h4>How it Works</h4>
            <span className="text-lg font-medium sm:text-wrap text-gray-800">Seamlessly connect with professionals, contractors, and suppliers in just a few steps</span>
          </div>

          <div className='text-md my-10 text-grey-600 my-0'>
            <ResponsiveInfographics />
          </div>
        </section>

      </main>
      <LandingFooter />
    </>
  );
};

export default HomePage;
