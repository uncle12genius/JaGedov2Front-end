// import SpActiveJobsTable from '@/app/shared/service-provider/tables/sp-active-jobs-table';
import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import SpCompletedJobsTable from '@/app/shared/service-provider/tables/sp-completed-jobs-table';
import ContractorCompletedJobsTable from '@/app/shared/service-provider/tables/sp-completed-jobs-table/contractor';
// import SpJobsTable from '@/app/shared/service-provider/tables/sp-jobs-table';
import { metaObject } from '@/config/site.config';
import axios, { BASE_URL } from '@/lib/axios';
import { getServerSession } from 'next-auth';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

const fetchCompleteJobs = async (params: any) => {
  const data = await axios.get(
    `${BASE_URL}/transactions?nbResultsPerPage=10000&status=approved,reviewed&assetId=${params.userId}`,
    {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
      },
    }
  );
  return data;
};

export default async function JobsPage() {
  const session = await getServerSession(authOptions);

  const userId = session?.user?.metadata?.assetId;

  const completeJobs = await fetchCompleteJobs({ userId });
  const compJobs = await completeJobs.data.results;

  const filteredJobs = compJobs.filter(
    (quotation: { metadata: { contractors: any[] } }) => {
      return quotation.metadata?.contractors?.includes(
        session?.user?.metadata?.assetId
      );
    }
  );

  return (
    <>
      {/* <Title as="h4" className="mb-3.5 font-semibold @2xl:mb-5 pb-5">
                Completed Jobs
            </Title> */}

      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
        <ContractorCompletedJobsTable
          className="relative @container @4xl:col-span-12  @7xl:col-span-12"
          completeJobs={filteredJobs}
        />
      </div>
    </>
  );
}
