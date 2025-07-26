'use client';

import { routes } from '@/config/routes';
import Image from 'next/image';
import { siteConfig } from '@/config/site.config';
import {
  PiUserCircleDuotone,
  PiBriefcaseDuotone,
  PiTrolleyDuotone,
  PiFolderDuotone,
  PiMoneyDuotone,
  PiHouseDuotone,
  PiDesktopDuotone,
  PiClipboardDuotone,
  PiStarDuotone,
  PiToolboxDuotone,
  PiGearDuotone,
  PiHammer,
  PiBriefcase,
  PiGear,
  PiHardHat,
  PiInfo,
  PiProjectorScreenChart,
  PiScrewdriver,
  PiStar,
  PiUserCirclePlus,
  PiUsersDuotone,
  PiToggleLeftDuotone,
  PiHeadset,
} from 'react-icons/pi';

export interface MenuItem {
  name?: string;
  href: string;
  target?: string;
  icon?: React.ReactNode;
  logo?: React.ReactNode;
  badge?: string;
  dropdownItems?: MenuItem[];
}

export let menuItems: MenuItem[] = [];

export const adminMenu: MenuItem[] = [
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="w-25 h-10 dark:invert"
        priority
      />
    ),
  },
  {
    name: 'Home',
    href: routes.admin.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/admin/login',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'My Workspace',
    href: routes.comingSoon,
    icon: <PiDesktopDuotone />,
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },

  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },

  {
    name: 'User Management',
    href: routes.admin.userMgt,
    icon: <PiUsersDuotone />,
  },

  {
    name: 'Registers',
    href: routes.admin.dashboard,
    icon: <PiFolderDuotone />,
    dropdownItems: [
      {
        name: 'Customers Register',
        href: routes.admin.customers,
        badge: '',
        dropdownItems: [
          {
            name: 'Individual',
            href: routes.admin.individual,
          },
          {
            name: 'Organization',
            href: routes.admin.organization,
          },
        ],
      },

      {
        name: 'Service  Provider Registers',
        href: routes.admin.customers,
        badge: '',
        dropdownItems: [
          {
            name: 'Fundi',
            href: routes.admin.fundi,
          },
          {
            name: 'Professional',
            href: routes.admin.professional,
          },
          {
            name: 'Contractor',
            href: routes.admin.contractor,
          },
          {
            name: 'Hardware',
            href: routes.admin.hardwares,
          },
        ],
      },
      
    ],
  },

  {
    name: 'Jobs',
    href: routes.admin.dashboard,
    icon: <PiClipboardDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.admin.requisitions,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.admin.quotations,
        badge: '',
      },
      {
        name: 'Active Jobs',
        href: routes.admin.active,
        badge: '',
      },

      {
        name: 'Complete Jobs',
        href: routes.admin.completed,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.admin.reviews,
        icon: <PiStarDuotone />,
      },
    ],
  },
  {
    name: 'Orders',
    href: '#',
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.admin.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.admin.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.admin.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.admin.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.admin.reviewedOrders,
        badge: '',
      },
    ],
  },


  {
    name: 'Help Desk',
    href: routes.global.helpDesk,
    icon: <PiHeadset />,
  },
  {
    name: 'FAQs',
    href: routes.global.FAQS,
    icon: <PiInfo />,
  },
];

export const customerMenu: MenuItem[] = [
  // label start
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="w-25 h-10 dark:invert"
        priority
      />
    ),
  },

  //label end
  {
    name: 'Home',
    href: '/',
    icon: <PiHouseDuotone />,
  },

  {
    name: 'Fundi ',
    href: routes.customers.generateInvoiceFundi,
    badge: '',
    icon: <PiHammer />,
  },

  {
    name: 'Professional',
    // href: routes.customers.generateInvoiceProfessional,
    href: routes.customers.generateInvoiceProfessional,
    badge: '',
    icon: <PiBriefcase />,
  },
  {
    name: 'Contractor',
    // href: routes.customers.generateInvoiceContractor,
    href: routes.customers.generateInvoiceContractor,
    badge: '',
    icon: <PiHardHat />,
  },
  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    badge: '',
    icon: <PiProjectorScreenChart />,
  },

  //   Requests
  // Quotations
  // Active
  // Completed

  {
    name: 'Jobs',
    href: '#',
    badge: '',
    icon: <PiBriefcase />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.customers.requisitions,
        badge: '',
        icon: <PiUserCirclePlus />,
      },
      {
        name: 'Quotations',
        href: routes.customers.quotations,
        icon: <PiScrewdriver />,
      },
      {
        name: 'Active',
        href: routes.customers.active,
        icon: <PiInfo />,
      },
      {
        name: 'Completed',
        href: routes.customers.complete,
        icon: <PiInfo />,
      },
      {
        name: ' Reviews',
        href: routes.customers.reviews,
        badge: '',
        icon: <PiStar />,
      },
    ],
  },
  {
    name: 'Orders',
    href: '#',
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.customers.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.customers.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.customers.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.customers.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.customers.reviewedOrders,
        badge: '',
      },
    ],
  },


  {
    name: 'Settings',
    href: '#',
  },

  {
    name: 'Help Desk',
    href: routes.global.helpDesk,
    icon: <PiHeadset />,
  },
  {
    name: 'FAQs',
    href: routes.global.FAQS,
    icon: <PiInfo />,
  },
  // // label end
  {
    name: 'Account Settings',
    href: routes.forms.profileSettings,
    icon: <PiGear />,
    dropdownItems: [
      {
        name: 'Profile',
        href: routes.customers.createCustomerProfile,
        badge: '',
        icon: <PiUserCirclePlus />,
      },
    ],
  },
];

export const fundiMenu: MenuItem[] = [
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="dark:invert"
        priority
      />
    ),
  },

  {
    name: 'Home',
    href: routes.serviceProvider.fundi.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'My Workspace',
    href: '#',
    icon: <PiDesktopDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },
  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },

  {
    name: 'Jobs',
    href: '#',
    icon: <PiToolboxDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.serviceProvider.fundi.requisitions,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.fundi.activeJobs,
        badge: '',
      },
      {
        name: 'Completed',
        href: routes.serviceProvider.fundi.completedJobs,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.fundi.reviews,
        icon: <PiStarDuotone />,
      },
    
      // {
      //   name: 'All Jobs',
      //   href: routes.serviceProvider.fundi.jobs,
      //   badge: '',
      // },
    ],
  },
  {
    name: 'Orders',
    href: '#',
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.serviceProvider.fundi.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.serviceProvider.fundi.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.fundi.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.serviceProvider.fundi.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.fundi.reviewedOrders,
        badge: '',
      },
    ],
  },

  {
    name: 'Help Desk',
    href: routes.global.helpDesk,
    icon: <PiHeadset />,
  },
  {
    name: 'FAQs',
    href: routes.global.FAQS,
    icon: <PiInfo />,
  },
  {
    name: 'Settings',
    href: '#',
    icon: <PiGearDuotone />,
    dropdownItems: [
      {
        name: 'Profile',
        href: routes.serviceProvider.fundi.profile,
        icon: <PiUserCircleDuotone />,
      },

      // {
      //   name: 'Change Password',
      //   href: '#',
      //   badge: '',
      // },
    ],
  },

  // {
  //   name: 'Profile',
  //   href: routes.serviceProvider.fundi.profile,
  //   icon: <PiUserCircleDuotone />,
  //   // dropdownItems: [
  //   //   {
  //   //     name: 'Create Profile',
  //   //     href: routes.serviceProvider.fundi.createProfile,
  //   //     badge: '',
  //   //   },
  //   //   {
  //   //     name: 'Edit Profile',
  //   //     href: routes.serviceProvider.fundi.editProfile,
  //   //     badge: '',
  //   //   },
  //   // ]
  // },

  {
    name: 'Customer Mode',
    href: '#',
    icon: <PiToggleLeftDuotone />,
  },
];

export const contractorMenu: MenuItem[] = [
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="dark:invert"
        priority
      />
    ),
  },
  {
    name: 'Home',
    href: routes.serviceProvider.contractor.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'My Workspace',
    href: '#',
    icon: <PiDesktopDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },
  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },

  {
    name: 'Jobs',
    href: '#',
    icon: <PiToolboxDuotone />,
    dropdownItems: [
      {
        name: 'Requisitions',
        href: routes.serviceProvider.contractor.requisitions,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.serviceProvider.contractor.quotations,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.contractor.activeJobs,
        badge: '',
      },
      {
        name: 'Completed',
        href: routes.serviceProvider.contractor.completedJobs,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.contractor.reviews,
        icon: <PiStarDuotone />,
      },
      // {
      //   name: 'All Jobs',
      //   href: routes.serviceProvider.contractor.jobs,
      //   badge: '',
      // },
    ],
  },
  {
    name: 'Orders',
    href: '#',
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.serviceProvider.contractor.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.serviceProvider.contractor.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.contractor.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.serviceProvider.contractor.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.contractor.reviewedOrders,
        icon: <PiStarDuotone />,
      },
    ],
  },


  {
    name: 'Help Desk',
    href: routes.global.helpDesk,
    icon: <PiHeadset />,
  },
  {
    name: 'FAQs',
    href: routes.global.FAQS,
    icon: <PiInfo />,
  },

  {
    name: 'Settings',
    href: '#',
    icon: <PiGearDuotone />,
    dropdownItems: [
      {
        name: 'Profile',
        href: routes.serviceProvider.contractor.profile,
        icon: <PiUserCircleDuotone />,
      },

      // {
      //   name: 'Change Password',
      //   href: '#',
      //   badge: '',
      // },
    ],
  },

  // {
  //   name: 'Profile',
  //   href: routes.serviceProvider.contractor.profile,
  //   icon: <PiUserCircleDuotone />,
  // },

  {
    name: 'Customer Mode',
    href: '#',
    icon: <PiToggleLeftDuotone />,
  },
];

export const professionalMenu: MenuItem[] = [
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="dark:invert"
        priority
      />
    ),
  },
  {
    name: 'Home',
    href: routes.serviceProvider.professional.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'My Workspace',
    href: '#',
    icon: <PiDesktopDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },
  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },
  {
    name: 'Jobs',
    href: '#',
    icon: <PiToolboxDuotone />,
    dropdownItems: [
      {
        name: 'Requisitions',
        href: routes.serviceProvider.professional.requisitions,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.serviceProvider.professional.quotations,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.professional.activeJobs,
        badge: '',
      },

      {
        name: 'Completed',
        href: routes.serviceProvider.professional.completedJobs,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.professional.reviews,
        icon: <PiStarDuotone />,
      },
      // {
      //   name: 'All Jobs',
      //   href: routes.serviceProvider.fundi.jobs,
      //   badge: '',
      // },
    ],
  },
  {
    name: 'Orders',
    href: "#",
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.serviceProvider.professional.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.serviceProvider.professional.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.serviceProvider.professional.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.serviceProvider.professional.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.serviceProvider.professional.reviewedOrders,
        icon: <PiStarDuotone />,
      },
    ],
  },


  {
    name: 'Help Desk',
    href: routes.global.helpDesk,
    icon: <PiHeadset />,
  },
  {
    name: 'FAQs',
    href: routes.global.FAQS,
    icon: <PiInfo />,
  },

  {
    name: 'Settings',
    href: '#',
    icon: <PiGearDuotone />,
    dropdownItems: [
      {
        name: 'Profile',
        href: routes.serviceProvider.professional.profile,
        icon: <PiUserCircleDuotone />,
      },

      // {
      //   name: 'Change Password',
      //   href: '#',
      //   badge: '',
      // },
    ],
  },

  {
    name: 'Customer Mode',
    href: '#',
    icon: <PiToggleLeftDuotone />,
  },
];

export const spDefault: MenuItem[] = [
  {
    name: 'Default Home',
    href: routes.serviceProvider.fundi.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'My Workspace',
    href: '#',
    icon: <PiDesktopDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
    // dropdownItems: [
    //   {
    //     name: 'Orders',
    //     href: routes.serviceProvider.fundi.orders,
    //     badge: '',
    //   },
    //   {
    //     name: 'Quotations',
    //     href: routes.serviceProvider.fundi.quotedOrders,
    //     badge: '',
    //   },
    //   {
    //     name: 'Active',
    //     href: routes.serviceProvider.fundi.activeOrders,
    //     badge: '',
    //   },
    //   {
    //     name: 'Complete',
    //     href: routes.serviceProvider.fundi.completeOrders,
    //     badge: '',
    //   },
    //   {
    //     name: 'Reviews',
    //     href: routes.serviceProvider.fundi.reviewedOrders,
    //     badge: '',
    //   },
    // ],
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },
  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },

  {
    name: 'Profile',
    href: routes.serviceProvider.contractor.profile,
    icon: <PiUserCircleDuotone />,
  },

  {
    name: 'Customer Mode',
    href: '#',
    icon: <PiToggleLeftDuotone />,
  },
];

export const hardwareMenu: MenuItem[] = [
  {
    // name: 'Jagedo',
    href: '#',
    logo: (
      <Image
        src={siteConfig.logo}
        alt={siteConfig.title}
        className="dark:invert"
        priority
      />
    ),
  },
  {
    name: 'Home',
    href: routes.hardwares.dashboard,
    icon: <PiHouseDuotone />,
  },

  {
    name: 'My Workspace',
    href: '#',
    icon: <PiDesktopDuotone />,
  },

  {
    name: 'Shop App',
    // href: routes.comingSoon,
    href: 'https://uatshop.jagedo.co.ke/',
    target: '_blank',
    icon: <PiTrolleyDuotone />,
  },
  {
    name: 'Orders',
    href: '#',
    icon: <PiTrolleyDuotone />,
    dropdownItems: [
      {
        name: 'Requests',
        href: routes.hardwares.orders,
        badge: '',
      },
      {
        name: 'Quotations',
        href: routes.hardwares.quotedOrders,
        badge: '',
      },
      {
        name: 'Active',
        href: routes.hardwares.activeOrders,
        badge: '',
      },
      {
        name: 'Complete',
        href: routes.hardwares.completeOrders,
        badge: '',
      },
      {
        name: 'Reviews',
        href: routes.hardwares.reviewedOrders,
        icon: <PiStarDuotone />,
      },
    ],
  },
  {
    name: 'My Projects',
    href: routes.comingSoon,
    icon: <PiBriefcaseDuotone />,
  },
  {
    name: 'Sales',
    href: routes.comingSoon,
    icon: <PiMoneyDuotone />,
  },

  {
    name: 'Settings',
    href: '#',
    icon: <PiGearDuotone />,
    dropdownItems: [
      {
        name: 'Profile',
        href: routes.hardwares.profile,
        icon: <PiUserCircleDuotone />,
      },
    ],
  },

  {
    name: 'Customer Mode',
    href: '#',
    icon: <PiToggleLeftDuotone />,
  },
];
