import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import ContractorActiveJobsTable from '@/app/shared/service-provider/tables/sp-active-jobs-table/contractor';
// import SpActiveJobsTable from '@/app/shared/service-provider/tables/sp-active-jobs-table/professional';
import { metaObject } from '@/config/site.config';
import { BASE_URL } from '@/lib/axios';
import axios from 'axios';
import { getServerSession } from 'next-auth';

export const metadata = {
  ...metaObject(),
};

const fetchActiveJobs = async (userId: any) => {
  const data = await axios.get(
    `${BASE_URL}/transactions?nbResultsPerPage=10000&status=active&assetId=${userId}`,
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

  const activeData = await fetchActiveJobs(userId);
  const activeJobs = await activeData.data.results;
  return (
    <>
      <div className="@container">
        <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-2 @7xl:grid-cols-12 3xl:gap-8">
          <ContractorActiveJobsTable
            className="relative  @container @4xl:col-span-12  @7xl:col-span-12"
            activeJobs={activeJobs}
          />
        </div>
      </div>
    </>
  );
}
