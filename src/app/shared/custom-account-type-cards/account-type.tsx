'use client';

import cn from '@/utils/class-names';

import CategoriesCard from '@/components/cards/categories-card';
import LoginCard from '@/components/cards/login-card';
import Link from 'next/link';
import BriefCaseLogo from '@public/icons/briefcase.png'
import ConstructionLogo from '@public/icons/construction.png'
import HardwareLogo from '@public/icons/hardware.png'
import ToolsLogo from '@public/icons/tools.png'
import UserLogo from '@public/icons/user_account.png'


export default function AccountType({ className }: { className?: string }) {
  return (

    <div className={cn(
      'grid grid-cols-1 gap-5 md:grid-cols-2 3xl:gap-6  4xl:gap-9 4xl:gap-x-12 ',
      className
    )}>
      <Link href='/signup/customer'>
        <LoginCard classname='w-10 h-10' alt='Customer' source={UserLogo} name="Customer" />
      </Link>

      {/* <!-- Fundi --> */}

      <Link href='/signup/fundi'>
        <LoginCard classname='w-10 h-10' alt='Fundi' source={ToolsLogo} name="Fundi" />
      </Link>

      {/* <!-- Professional --> */}
      <Link href='/signup/professional'>
        <LoginCard classname='w-10 h-10' alt='Professional' source={BriefCaseLogo} name="Professional" />
      </Link>

      {/* <!-- Contractor --> */}
      <Link href='/signup/contractor'>
        <LoginCard classname='w-10 h-10' alt='Contractor' source={ConstructionLogo} name="Contractor" />
      </Link>

      {/* <!-- Hardware --> */}
      <Link href='/signup/hardware'>
        <LoginCard classname='w-10 h-10' alt='Hardware' source={HardwareLogo} name="Hardware" />
      </Link>
      {/* </div> */}
      {/* </div> */}

    </div>
  );
}