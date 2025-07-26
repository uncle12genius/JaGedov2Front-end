import * as React from 'react';
import Image from 'next/image';
import JapageologoV2 from '@public/Japageologo.png';
import FaceBookLogo from '@public/icons/facebook.png'
import LinkedInLogo from '@public/icons/linkedin.png'
import InstagramLogo from '@public/icons/instagram.png'
import TikTokLogo from '@public/icons/tiktok.png'
import XLogo from '@public/icons/twitter.png'
import styles from '@/app/landing/main.module.css';

const LandingFooter: React.FC = () => {
  return (
    <footer className={"py-8 px-20 p-15 border-t"}>
      <div className={"container mx-auto flex flex-col md:flex-row justify-between items-center " + styles.footer_container}>

        <div className={"flex items-center w-[350px] space-x-2 px-10"}>
          <Image className='rounded-xl border-2 border-white' src={JapageologoV2} alt="Logo" />
        </div>

        <div className={'text-center md:text-left mt-4 md:mt-0 flex flex-col items-center'}>
          <h3 className="font-semibold text-lg">Quick Links</h3>
          <ul className="space-y-1 text-sm text-gray-600 justify-items-center">
            <li><a href="https://jagedoplatform.zohodesk.com/portal/en/kb/jagedo-innovations-limited" className="hover:text-blue-600">FAQ</a></li>
            <li><a href="https://jagedoplatform.zohodesk.com/portal/en/newticket" className="hover:text-blue-600">Help Desk</a></li>
            <li><a href="https://jagedo.s3.us-east-1.amazonaws.com/legal/Jagedo%20Data%20Protection%20Policy.pdf" className="hover:text-blue-600">Terms of Service</a></li>
            <li><a href="https://jagedo.s3.us-east-1.amazonaws.com/legal/Jagedo%20Data%20Protection%20Policy.pdf" className="hover:text-blue-600">Privacy & Data Protection Policy</a></li>
          </ul>
        </div>

        {/* Contact Section  */}
        <div className="text-center md:text-left mt-4 md:mt-0 flex flex-col items-center">
          <h4 className="font-semibold text-lg">Contact Us</h4>
          <p className="text-sm text-gray-600"> <a href="tel:+254768647160" >Phone: +254 768 647 160</a></p>
          <p className="text-sm text-gray-600">
            Email: <a href="mailto:info@jagedo.co.ke" className="text-blue-600 hover:underline">info@jagedo.co.ke</a>
          </p>
        </div>

        {/* <!-- Social Media Links --> */}
        <div className={"mt-4 md:mt-0 flex flex-col items-center "}>

          <h4 className="font-semibold text-lg">Follow Us</h4>
          <div className=' w-[200px] flex flex-row space-x-4 transition-transform hover:scale-120'>

            <a href="https://x.com/jaGedo_?t=ZO64afvms6OMvL0d1GTMkQ&s=09" target="_blank" rel="noopener noreferrer">
              <Image src={XLogo} alt="X" />
            </a>

            <a href="https://facebook.com/profile.php?id=100093668226700" target="_blank" rel="noopener noreferrer">
              <Image src={FaceBookLogo} alt="Facebook" />
            </a>

            <a href="https://www.instagram.com/jagedo._" target="_blank" rel="noopener noreferrer">
              <Image src={InstagramLogo} alt="Instagram" />
            </a>

            <a href="https://www.linkedin.com/company/jagedo/" target="_blank" rel="noopener noreferrer">
              <Image src={LinkedInLogo} alt="LinkedIn" />
            </a>

            <a href="https://www.tiktok.com/@_jagedo" target="_blank" rel="noopener noreferrer">
              <Image src={TikTokLogo} alt="TikTok" />
            </a>
          </div>
        </div>

      </div>

      {/* <!-- Footer Bottom --> */}
      <div className="mt-2 text-center text-sm text-gray-500">
        &copy; 2024 JaGedo
      </div>
    </footer>
  );
};

export default LandingFooter;
