import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import ProfessionalQuotationsTable from '@/app/shared/service-provider/tables/sp-quotations-table/professional';
import { metaObject } from '@/config/site.config';
import { BASE_URL } from '@/lib/axios';
import axios from 'axios';
import { getServerSession } from 'next-auth';

export const metadata = {
  ...metaObject(),
};

const fetchQuotations = async (params: any) => {
  const data = await axios.get(
    `${BASE_URL}/transactions?nbResultsPerPage=10000&status=assigned,under+review,assigned+quotation`,
    {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
      },
    }
  );
  return data;
};

export default async function QuotationsPage() {
  const session = await getServerSession(authOptions);

  const quotationData = await fetchQuotations({});
  const quotations = await quotationData.data.results;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 @4xl:grid-cols-1 3xl:gap-8">
        <ProfessionalQuotationsTable
          quotationData={quotations}
          className="relative @container @4xl:col-span-12  @7xl:col-span-8"
        />
      </div>
    </>
  );
}
