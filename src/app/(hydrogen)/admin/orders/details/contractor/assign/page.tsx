import PageHeader from '@/app/shared/commons/page-header';

import FundisTable from '@/app/shared/admin/dashboard/tables/fundi';
import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import AssignProfessionalsTable from '@/app/shared/admin/dashboard/tables/assign-professionals';
import AssignContractorsTable from '@/app/shared/admin/dashboard/tables/assign-contractors';
import AssignHardwaresTable from './contractor-table';
import AssignFundisTable from './contractor-table';
import AssignContractorShopAppTable from './contractor-table';

export const metadata = {
  ...metaObject('Assign Service Providers'),
};

const fetchAssets = async (county: string, serviceProvider: string) => {
  try {
    const fundis = await apiRequest({
      method: 'POST',

      endpoint: `/search`,
      data: {
        query: serviceProvider,
        customAttributes: {
          // county: county,
        },
        nbResultsPerPage: 10000,
      },
    });
    return fundis;
  } catch (error) {
    console.error('Failed to fetch transaction details:', error);
    return null;
  }
};

const fetchContractorAssets = async (
  county: string,
  serviceProvider: string,
  subCategory: string
) => {
  try {
    const customAttributes: any = {
      // county: county,
    };

    // Assign contractorCategories based on subCategory
    switch (subCategory.toLowerCase()) {
      case 'water':
        customAttributes.contractorCategories = ['Water'];
        break;
      case 'housing':
        customAttributes.contractorCategories = ['Housing'];
        break;
      case 'mechanical':
        customAttributes.contractorCategories = ['Mechanical'];
        break;
      case 'roads':
        customAttributes.contractorCategories = ['Roads'];
        break;
      case 'energy':
        customAttributes.contractorCategories = ['Energy'];
        break;
      case 'nca':
        customAttributes.contractorCategories = ['NCA'];
        break;
      default:
        console.error('Unknown subCategory:', subCategory);
        return null; // Prevent further execution if subCategory is invalid
    }

    const fundis = await apiRequest({
      method: 'POST',
      endpoint: `/search`,
      data: {
        query: serviceProvider,
        customAttributes: customAttributes,
        nbResultsPerPage: 10000,
      },
    });

    return fundis;
  } catch (error) {
    console.error('Error fetching contractor assets:', error);
    return null;
  }
};

interface PageProps {
  searchParams: any;
}

export default async function AddtoServiceProviders({
  searchParams,
}: PageProps) {
  // const requestId = searchParams.requestId;
  const county = searchParams.county;
  const orderId = searchParams.orderId;
  const orderNumber = searchParams.orderNumber;
  const category = searchParams.category;
  const userEmail = searchParams.userEmail;
  const userPhone = searchParams.userPhone;
  // const countyLower = county.toLowerCase();

  const hardwaresAccounts = await fetchAssets("", 'Contractor');
  const hardwareAccountsList =
  hardwaresAccounts?.results.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata.userId,
        userId: item.metadata.userId,
        date: item.metadata?.date || '',
        firstName: item.metadata.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata.phone,
        email: item.metadata.email || '',
        category: item.metadata.category,
        profession: item.metadata?.profession || '',
        level: item.metadata.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];
    // const filteredList = hardwareAccountsList.filter((item: any) => item.email === userEmail && item.phone === userPhone);
  // const storedCategory = subCategory.toLowerCase();
  const pageHeader = {
    title: `ORDER NUMBER #${orderNumber} - Assign Contractor`,
  };

  return (
    <div className="@container">
      <PageHeader title={pageHeader.title}></PageHeader>

      {
        hardwareAccountsList.length > 0 ? (
          <AssignContractorShopAppTable hardwareAccounts={hardwareAccountsList} />
        ) : (
          <div className="text-center">No fundi with details found</div>
        )
      }

      <div className="mt-6">
      </div>
    </div>
  );
}
