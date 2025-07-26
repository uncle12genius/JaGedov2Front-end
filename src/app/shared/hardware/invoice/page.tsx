import { PiDownloadSimpleBold } from 'react-icons/pi';
// import InvoiceDetails from '@/app/shared/invoice/invoice-details';
// import PrintButton from '@/app/shared/print-button';
// import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import { routes } from '@/config/routes';
import PageHeader from '../../commons/page-header';
import { PiPrinterBold } from 'react-icons/pi';
import { Button, ButtonProps, } from 'rizzui';
import cn from '@/utils/class-names';
import axios from 'axios';
import { SHOP_APP_URL } from '@/lib/axios';
import InvoiceDetailsShopApp from './invoice-details';

function PrintButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="outline"
      className={cn('w-full @lg:w-auto', className)}
      {...props}
    >
      <PiPrinterBold className="me-1.5 h-[17px] w-[17px]" />
      Print
    </Button>
  );
}
export const metadata = {
  ...metaObject('Invoice'),
};

const pageHeader = {
  title: 'Invoice Details',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.invoice.home,
      name: 'Invoice',
    },
    {
      name: 'Details',
    },
  ],
};

const fetchOrder = async (id: any) => {
  const res = await axios.get(
    `${SHOP_APP_URL}/orderDetails?orderId=${id}`
  );
  const data = await res.data;
  return data;
};

export default async function ShopAppInvoiceDetailsPage(
  {
    order
  }: {
    order: any;
  }
) {

  return (
    <>
      {
        order.success ? (
          <>
            <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
              <div className="mt-4 flex items-center gap-3 @lg:mt-0">
                <PrintButton />
                <Button className="w-full @lg:w-auto">
                  <PiDownloadSimpleBold className="me-1.5 h-[17px] w-[17px]" />
                  Download
                </Button>
              </div>
            </PageHeader>
            <InvoiceDetailsShopApp order={order.data[0]} />
          </>
        ) : (
          <>
            <div>
              <h1>Order Not found...</h1>
            </div>
          </>
        )
      }
    </>
  );
}
