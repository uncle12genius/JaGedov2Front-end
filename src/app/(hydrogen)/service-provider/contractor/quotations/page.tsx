import { authOptions } from '@/app/api/auth/[...nextauth]/auth-options';
import ContractorQuotationsTable from '@/app/shared/service-provider/tables/sp-quotations-table/contractor';
import { metaObject } from '@/config/site.config';
import { BASE_URL } from '@/lib/axios';
import axios from 'axios';
import { getServerSession } from 'next-auth';
import { Title } from 'rizzui';

export const metadata = {
  ...metaObject(),
};

export default async function QuotationsPage() {
  const session = await getServerSession(authOptions);

  const assetId = session?.user?.metadata?.assetId;

  const fetchQuotations = async (params: any) => {
    const data = await axios.get(
      `${BASE_URL}/transactions?nbResultsPerPage=10000&status=assigned,assigned+quotation`,
      {
        headers: {
          Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
        },
      }
    );
    return data;
  };

  const quotationData = await fetchQuotations({});
  const quotations = await quotationData.data.results;

  return (
    <>
      <ContractorQuotationsTable
        quotationData={quotations}
        className="relative @container @4xl:col-span-12  @7xl:col-span-12" />
    </>
  );
}
