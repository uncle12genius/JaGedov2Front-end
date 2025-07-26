'use client';

import {
  AdvancedRadio,
  Button,
  Checkbox,
  Radio,
  RadioGroup,
  Text,
  Textarea,
} from 'rizzui';
import { Fragment, useState } from 'react';
import cn from '@/utils/class-names';
import { Controller, useForm } from 'react-hook-form';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { usePathname, useSearchParams } from 'next/navigation';
import toast from 'react-hot-toast';
import axios from 'axios';
import { SHOP_APP_URL } from '@/lib/axios';
import { metadata } from '@/app/layout';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
// import { useFieldArray, useFormContext } from 'react-hook-form';
// import { BillTableType } from './view-bill';

// type Props = {
//     index: number;
//     billTableValues: BillTableType[]
// }

const data = [
  {
    question: 'Quality of service',
  },
  {
    question: 'Quality of product',
  },
  {
    question: 'Quality of delivery',
  },
  {
    question: 'Quality of customer service',
  },
  {
    question: 'Quality of after sales service',
  },
];

export default function AddShopAppReviewComponent({
  order,
}: {
  order: any;
}) {


  const [answers, setAnswers] = useState(
    data.map((item) => ({
      question: item.question,
      value: 0,
    }))
  );

  const [comments, setComments] = useState('');
  // const { control, handleSubmit } = useForm()
  const pathname = usePathname();
  const params = useSearchParams();
  const session = useSession();
  console.log(session, 'session');
  let userType = session.data?.user?.role;
  userType === 'contractor' || userType === 'professional' || userType === "hardware" || userType === "fundi" ? (userType = 'serviceProvider') : (userType = userType);

  if (params.get('id') === null) {
    return (
      <div>
        <p>Order ID not found</p>
      </div>
    );
  }



  const handleAnswerChange = (index: number, value: number) => {
    setAnswers((prevAnswers) =>
      prevAnswers.map((answer, i) =>
        i === index ? { ...answer, value } : answer
      )
    );
  };

  const handleSubmit = async (e: any) => {

    e.preventDefault();
    console.log('answers', answers);
    console.log('comments', comments);
    const res = await axios.patch(
      `${SHOP_APP_URL}/orders`,
      {
        orderId: order.orderId,
        metadata: {
          ...order.metadata,
          [`${userType}Review`]: {
            answers,
            comments,
        },
        }
      },
      {
        headers: {
          Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
        },
      }
    );

    const response = await res.data;
    if (response) {
      toast.success('Review added successfully');
      // window.location.href = '/hardware/orders';
      // router.push(routes.hardwares.reviewedOrders);
    } else {
      toast.error('Failed to add review');
    }
  };

  return (
    <>
      <div className="relative rounded-lg border border-muted bg-gray-0 px-2 pb-8 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
        <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
          Add Review
        </p>

        <div className="grid grid-cols-9 gap-2 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
          <TableHeaderCell className="col-span-1 flex items-center justify-center py-2">
            <Text className="font-semibold text-gray-500">No.</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-3 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">Question</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">
              Strongly Disagree
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">Disagree</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">Neutral</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">Agree</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center p-1 py-2">
            <Text className="font-semibold text-gray-500">Strongly Agree</Text>
          </TableHeaderCell>
        </div>

        <>
          <form>
            {data.map((field, index) => {
              return (
                <Fragment key={`add-review-table-${index}`}>
                  <div>
                    <div className="group grid min-h-10 grid-cols-9 gap-0 border-b border-muted py-2 dark:border-muted/20">
                      <div className="col-span-1 w-full p-2 pe-4 text-center text-gray-900 dark:text-gray-0">
                        {index + 1}
                      </div>

                      <div className="col-span-3 p-2">
                        <Text className="text-gray-900 dark:text-gray-0">
                          {field.question}
                        </Text>
                      </div>

                      {[1, 2, 3, 4, 5].map((value) => (
                        <Radio
                          key={value}
                          value={value}
                          name={`review-q${index}`}
                          className="col-span-1 p-2 ps-4"
                          onChange={() => handleAnswerChange(index, value)}
                        />
                      ))}
                    </div>
                  </div>
                </Fragment>
              );
            })}
          </form>
        </>
      </div>

      <div className="mt-4 pb-4 pt-4">
        <Textarea
          placeholder="Add comments..."
          textareaClassName="h-24 w-full"
          className=""
          label="Comments"
          onChange={(e) => setComments(e.target.value)}
        />
      </div>
      <div className="mt-8 flex justify-center">
        <Button className="px-8" onClick={handleSubmit} type="submit">
          Submit
        </Button>
      </div>

    </>
  );
}

function TableHeaderCell({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'font-semibold [&_input]:uppercase [&_input]:text-gray-500 dark:[&_input]:text-gray-400',
        className
      )}
    >
      {children}
    </div>
  );
}
