'use client';

import { useEffect, useRef, useState } from 'react';
import { Text, Checkbox, Modal } from 'rizzui';
// import SimpleBar from 'simplebar-react';
import { routes } from '@/config/routes';
import FirstTable from './first-table';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  FormProvider,
  SubmitHandler,
  useFieldArray,
  useForm,
  useFormContext,
} from 'react-hook-form';
import {
  CREATE_QUOTATION_DEFAULT_VALUE,
  CREATE_QUOTATION_VIEW_VALUE,
  createQuotationSchema,
  CreateQuotationType,
} from '@/utils/create-quotation.schema';
import SecondTable from './second-table';
import ThirdTable from './third-table';
import FourthTable from './fourth-table';
// import CustomFormFooter from '@/components/custom-form-footer-with-upload';
// import FormFooter from '@/components/form-footer';
import AttachmentsBlock from '../attachments-block';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import FormFooter from '@/components/custom-form-footer';
import Link from 'next/link';
import ViewAttachmentsBlock from '../view-attachments-block';
import ContractorAttachments from '../contractor/attachments';
import CustomMultiStepComponent from '@/app/shared/custom-multi-step-quotation';
import { professionalCreateQuotationSteps } from './data';
import { motion } from 'framer-motion';
import ViewProfessionalQuotation from './view/view-quotation';
import axios from 'axios';
import { BASE_URL } from '@/lib/axios';
import apiRequest from '@/lib/apiService';
import { metadata } from '@/app/layout';
import PreViewProfessionalQuotation from './view/preview-quotation';
import { useSession } from 'next-auth/react';

export default function ProfessionalCreateQuotationComponent({
  requestDetails,
  userDetails,
}: {
  requestDetails: any;
  userDetails: any;
}) {
  const [modalState, setModalState] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isAgreementChecked, setIsAgreementChecked] = useState(false);
  const searchParams = useSearchParams();
  const printRef = useRef(null);
  // const handlePrint = useReactToPrint({
  //   content: () => printRef.current,
  // });

  const router = useRouter();
  const jobId = searchParams.get('jobId');
  const pathname = usePathname();
  const viewQuotation = pathname.includes('quotations');

  const handleAgreementChange = () => {
    setIsAgreementChecked(!isAgreementChecked);
  };

  const user = useSession();
  const handleRedirect = () =>
    router.push(routes.serviceProvider.professional.quotations);

  const onSubmit: SubmitHandler<CreateQuotationType> = async (data) => {
    setIsLoading(true);

    const mergedFourthTable = [
      ...data.fourthTable,
      ...data.fourthTableTwo,
      ...data.fourthTableThree,
    ];
    const filteredFourthTable = mergedFourthTable.filter(
      (milestone) => milestone.amount > 0
    );
    const updateData = {
      topicId: requestDetails.id,
      senderId: userDetails.metadata.assetId,
      receiverId: requestDetails.metadata.customerId,
      content: 'Quotation',
      attachments: data.attachmentsTable,
      metadata: {
        serviceProvider: userDetails,
        status: 'pending bid',
        firstTable: data.firstTable,
        secondTable: data.secondTable,
        thirdTable: data.thirdTable,
        fourthTable: filteredFourthTable,
        attachmentsTable: data.attachmentsTable,
        grandTotal: data.grandTotal,
        totalExpensesCost: data.totalExpensesCost,
        totalProfessionalFees: data.totalProfessionalFees,
      },
    };

    const quotationRes = await axios.post(`${BASE_URL}/messages`, updateData, {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
      },
    });

    const transBefore = await axios.get(
      `${BASE_URL}/transactions/${requestDetails.id}`, {
      headers: {
        Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
      },
    });

    const transactionRes = await axios.patch(
      `${BASE_URL}/transactions/${requestDetails.id}`,
      {
        metadata: {
          ...transBefore.data?.metadata,
          status: 'quoted',
          quotations: [
            ...(transBefore.data?.metadata.quotations || []),
            quotationRes.data.id,
          ],
          professionals: [
            ...(transBefore.data?.metadata.professionals || []),
            userDetails.metadata.assetId,
          ],

          serviceProviderIds: [
            ...(transBefore.data?.metadata.serviceProviderIds || []),
            userDetails.id,
          ],
        },
      },
      {
        headers: {
          Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
        },
      }
    );

    if (transactionRes.status === 200) {
      router.refresh();
      router.push(routes.serviceProvider.professional.quotations);
    }
    setIsLoading(false);
    router.push(routes.serviceProvider.professional.quotations);
  };

  const onSubmit1 = async (data: any) => {
    const mergedMilestonesTable = [
      data.thirdTable,
      ...data.fourthTable,
      ...data.fourthTableTwo,
      ...data.fourthTableThree,
    ];
    const filteredMilestonesTable = mergedMilestonesTable.filter(
      (milestone) => milestone.amount > 0
    );

    const totalExpenses = filteredMilestonesTable.reduce(
      (item: any, acc: any) => {
        return (acc += item.amount);
      },
      0
    );

    let grandTotal = totalExpenses;
    let wht = 0.05 * grandTotal;
    let jagedoComm = 0.1 * grandTotal;
    let spPayable = grandTotal - wht - jagedoComm;
  };

  const defaults = CREATE_QUOTATION_DEFAULT_VALUE;
  if (user !== undefined && user.data) {
    defaults.firstTable[0].serviceProvider = 'Lead Associate';
    defaults.firstTable[0].emailAddress = user.data.user.email;
    defaults.firstTable[0].name =
      user.data.user.firstname + ' ' + user?.data?.user.lastname;
    defaults.firstTable[0].uniqueId = user.data.user.id;
  }

  return (
    <>
      <CustomMultiStepComponent<CreateQuotationType>
        validationSchema={createQuotationSchema}
        onSubmit={onSubmit}
        useFormProps={{
          mode: 'onChange',
          defaultValues: CREATE_QUOTATION_DEFAULT_VALUE,
        }}
        steps={professionalCreateQuotationSteps}
        loading={isLoading}
        isChecked={isAgreementChecked}
        setModalState={setModalState}
        redirect={handleRedirect}
      // fieldName='bill'
      >
        {(methods, currentStep, delta) => {
          return (
            <>
              <Modal
                isOpen={modalState}
                onClose={() => setModalState(false)}
                customSize="1080px"
                // size='xl'
                // overlayClassName="backdrop-blur"
                containerClassName="!max-w-4xl !shadow-2xl !max-h-screen !overflow-y-auto"
              >
                <PreViewProfessionalQuotation
                  setModalState={setModalState}
                  quotationDetails={CREATE_QUOTATION_DEFAULT_VALUE}
                />
                <div></div>
              </Modal>

              {/* Step 1 */}
              {currentStep === 0 && (
                <motion.div
                  initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {/* Table */}
                  <FirstTable user={user} viewQuotation={viewQuotation} />
                </motion.div>
              )}

              {/* Step 2 */}
              {currentStep === 1 && (
                <motion.div
                  initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {/* Table */}
                  <SecondTable />
                </motion.div>
              )}

              {/* Step 3 */}
              {currentStep === 2 && (
                <motion.div
                  initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {/* Table */}
                  <ThirdTable />
                </motion.div>
              )}

              {/* Step 4 */}
              {currentStep === 3 && (
                <motion.div
                  initial={{ x: delta >= 0 ? '50%' : '-50%', opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {/* Table */}
                  <FourthTable />
                  <ContractorAttachments />

                  <div className="col-span-2 mb-8 mt-6 flex items-start ps-2 text-gray-700">
                    <Checkbox
                      checked={isAgreementChecked}
                      onChange={handleAgreementChange}
                      className="[&>label.items-center]:items-start [&>label>div.leading-none]:mt-0.5 [&>label>div.leading-none]:sm:mt-0 [&>label>span]:font-medium"
                      label={
                        <Text as="span" className="ps-1 text-gray-500">
                          I agree to the{' '}
                          <Link
                            href="https://jagedo.s3.us-east-1.amazonaws.com/legal/JaGedo+Professional+Agreement.pdf"
                            target='_blank'
                            className="font-semibold text-gray-700 transition-colors hover:text-primary"
                          >
                            Professional Agreement
                          </Link>
                        </Text>
                      }
                    />
                  </div>
                </motion.div>
              )}
            </>
          );
        }}
      </CustomMultiStepComponent>
    </>
  );
}
