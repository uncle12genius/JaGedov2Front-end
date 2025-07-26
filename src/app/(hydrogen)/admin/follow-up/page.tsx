import CustomTextArea2 from '@/app/shared/account-settings/custom-text-area2';
import QuotationReportTable from '@/app/shared/admin/dashboard/tables/quotation-report';
import PageHeader from '@/app/shared/commons/page-header';
import ToastButton from '@/components/buttons/toast-button';
import { routes } from '@/config/routes';
import { metaObject } from '@/config/site.config';
import Link from 'next/link';
import { Textarea } from 'rizzui';
import CustomerFollowup from '.';

export const metadata = {
  ...metaObject('Profile Page'),
};

const pageHeader = {
  title: 'Customer Follow up',
  breadcrumb: [
    {
      href: routes.admin.analyzeQuotations,
      name: '',
    },
    {
      name: '',
    },
  ],
};

export default function GenerateReport() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />

      <CustomerFollowup />
    </>
  );
}
