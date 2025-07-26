'use client';

import { Button, Loader } from 'rizzui';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import ViewQuotation from '@/app/shared/service-provider/create-quotation/contractor/view/view-quotation';
import { useSession } from 'next-auth/react';
import { routes } from '@/config/routes';
import { DUMMY_ID } from '@/config/constants';
import { useState } from 'react';
import { CREATE_CONTRACTOR_QUOTATION_DEFAULT_VALUE, createContractorQuotationSchema, CreateContractorQuotationType } from '@/utils/create-contractor-quotation.schema';
import toast from 'react-hot-toast';

export default function ViewContractorQuotationComponent(
  { quotationDetails, quotationId }: { quotationDetails: any; quotationId: string }
) {
  const contractorQuotation = {
    bill: quotationDetails?.metadata.bill,
    milestonesTable: quotationDetails?.metadata.milestonesTable,
    attachmentsTable: quotationDetails?.metadata.attachmentsTable,
    total: quotationDetails?.metadata.total,
  };

  const [loading, setLoading] = useState<boolean>(false);  // Manage loading state
  const router = useRouter();
  const searchParams = useSearchParams();
  const transactionId = searchParams.get('id');
  const { data: session } = useSession();
  const role = session?.user.role;

  // Form initialization
  const methods = useForm<CreateContractorQuotationType>({
    mode: 'onChange',
    defaultValues: contractorQuotation || CREATE_CONTRACTOR_QUOTATION_DEFAULT_VALUE,
    resolver: zodResolver(createContractorQuotationSchema),
  });

  // Function to navigate back
  const handleAltBtn = () => {
    router.back();
  };

  // Function to handle Generate Invoice button click
  const handleGenerateInvoiceBtn = async () => {
    setLoading(true);  // Set loading to true to show loader
    try {
      // Simulate navigation or an API call
      await router.push(`${routes.customers.details(DUMMY_ID)}?id=${transactionId}&messageId=${quotationId}`);
    } catch (error) {
      toast.error('Error generating invoice');
      console.error('Error generating invoice:', error);
    } finally {
      setLoading(false);  // Set loading to false after the action is complete
    }
  };

  return (
    <>
      <div className="rounded-2xl @container">
        <FormProvider {...methods}>
          <form className="rounded-xl bg-white">
            <ViewQuotation />

            <div className='sticky bottom-0 left-0 right-0 z-10 mt-8 -mb-8 flex items-center justify-center gap-4 border-t bg-white px-4 py-2 md:px-5 lg:px-6 3xl:px-8 4xl:px-10 dark:bg-gray-50'>
              <Button onClick={handleAltBtn}>
                Back
              </Button>

              {/* Conditionally render button if the role is 'customer' */}
              {role === 'customer' && (
                <Button
                  disabled={loading}  // Disable button while loading is true
                  onClick={handleGenerateInvoiceBtn}
                >
                  {loading ? <Loader /> : 'Generate Invoice'}
                </Button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </>
  );
}
