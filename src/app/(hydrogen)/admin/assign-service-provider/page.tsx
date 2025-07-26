import { metaObject } from '@/config/site.config';
import apiRequest from '@/lib/apiService';
import AddtoServiceProvidersIndex from '.';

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
          active: true,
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
      active: true,
    };

    // Assign contractorCategories based on subCategory
    switch (subCategory.toLowerCase()) {
      case 'water':
        customAttributes.contractorCategories = ['Water'];
        break;
      case 'electrical':
        customAttributes.contractorCategories = ['Electrical'];
        break;
      // case 'electrician':
      //   customAttributes.contractorCategories = ['Electrical'];
      //   break;
      case 'building works':
        customAttributes.contractorCategories = ['Building works'];
        break;
      case 'mechanical':
        customAttributes.contractorCategories = ['Mechanical'];
        break;
      case 'roads and other civil works':
        customAttributes.contractorCategories = ['Roads and other civil works'];
        break;
      default:
        console.error('Unknown subCategory:', subCategory);
        return null; // Prevent further execution if subCategory is invalid
    }

    type RequestMethod = 'GET' | 'POST' | 'PATCH';

    interface RequestOptions {
      method: RequestMethod;
      endpoint: string;
      data?: object;
      headers?: object;
    }

    const contractorPayLoad: RequestOptions = {
      method: 'POST',
      endpoint: `/search`,
      data: {
        query: serviceProvider,
        customAttributes: customAttributes,
        nbResultsPerPage: 10000,
      },
    };

    const contractorsResult = await apiRequest(contractorPayLoad);

    return contractorsResult;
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
  const requestId = searchParams.requestId;
  const subCategory = searchParams.subCategory;

  const storedCategory = decodeURIComponent(subCategory.toLowerCase());

  // const countyLower = county.toLowerCase();

  const fundis = await fetchAssets('countyLower', 'Fundi');
  const professionals = await fetchAssets('countyLower', 'Professional');
  const contractors = await fetchContractorAssets(
    'countyLower',
    'Contractor',
    storedCategory
  );


  const fundiList =
    fundis?.results?.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata?.userId || '',
        userId: item.metadata?.userId || '',
        date: item.metadata?.date || '',
        firstName: item.metadata?.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata?.phone,
        email: item.metadata?.email || '',
        category: item.metadata?.category,
        skill: item.metadata?.skill || '',
        level: item.metadata?.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];

  const professionalList =
    professionals?.results?.map((item: any, index: number) => {
      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata?.userId || '',
        userId: item.metadata?.userId || '',
        date: item.metadata?.date || '',
        firstName: item.metadata?.firstName,
        lastName: item.metadata?.lastName,
        phone: item.metadata?.phone,
        email: item.metadata?.email || '',
        category: item.metadata?.category,
        profession: item.metadata?.profession || '',
        level: item.metadata?.level || '',
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];

  const contractorList =
    contractors?.results?.map((item: any, index: number) => {
      // Find the category in categoriesTable that matches the storedCategory
      const matchingCategory =
        item?.metadata?.categoriesTable?.find(
          (cat: any) => cat.category.toLowerCase().trim() === storedCategory
        ) || [];

      return {
        no: index + 1,
        id: item.id || '',
        spId: item.metadata.userId,
        userId: item.metadata.userId,
        date: item.metadata?.date || '',
        organizationName: item.metadata?.organizationName,
        firstName: item.metadata?.organizationName,
        lastName: item.metadata?.lastName,
        phone: item.metadata?.phone,
        email: item.metadata?.email || '',
        category: item.metadata?.category,
        contractor: matchingCategory?.category || '', // Use the matched category value
        level: matchingCategory?.subCategory || '', // Use the matched level (subCategory)
        county: item.metadata?.county || '',
        subCounty: item.metadata?.subCounty || '',
      };
    }) || [];



  const pageHeader = {
    title: `REQ ${requestId}`,
  };

  // the id of the selected row, should not belong to the booking requset. For a given requestId aka transactionId
  // res.data.metadata.bookingRequests
  // console.log("Profess :: ", professionalList)
  /*
    {
    no: 4,
    id: 'ast_TOJB0ne12mk1tYIea2mk',
    spId: 'usr_uoKMNze1gv81uCQy3gv8',
    userId: 'usr_uoKMNze1gv81uCQy3gv8',
    date: '',
    firstName: 'professional',
    lastName: '01',
    phone: '0794083470',
    email: 'professional01@jagedo.co.ke',
    category: 'professional',
    profession: 'architect',
    level: 'professional',
    county: 'nairobi',
    subCounty: 'dagoretti-north'
  },
  */


  return (
    <AddtoServiceProvidersIndex
      fundiList={fundiList}
      professionalList={professionalList}
      contractorList={contractorList}
    />
  );
}
