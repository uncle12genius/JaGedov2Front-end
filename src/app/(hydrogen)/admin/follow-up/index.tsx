import ToastButton from '@/components/buttons/toast-button';
import { routes } from '@/config/routes';
import Link from 'next/link';
import { Textarea } from 'rizzui';

const CustomerFollowup = () => {
  return (
    <div className="mt-2 flex flex-col gap-y-6 @container sm:gap-y-10">
      <Textarea></Textarea>
      <Link
        href={routes.admin.dashboard}
        className="grid grid-cols-1 @lg:w-auto"
      >
        <ToastButton
          title="Send follow up message"
          message="Request sent, Customer Notified!"
        />
      </Link>
    </div>
  );
};

export default CustomerFollowup;
