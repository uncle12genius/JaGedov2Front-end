'use client';

import { Text } from 'rizzui';
import { Fragment, useEffect, useState } from 'react';
import cn from '@/utils/class-names';
import { useFormContext } from 'react-hook-form';
import {
  BillTableType,
  BillType,
} from '@/utils/create-contractor-quotation.schema';
import { useBills } from '@/app/context/billsContext';

export default function BillSummary() {
  const { getValues, watch } = useFormContext();
  // const [subTotal, setSubTotal] = useState(0)
  const values = getValues();
  let subTotal: any;
  let subTotalsTotal = 0;
  values?.bill.forEach((bill: BillType, index: number) => {
    const billSubTotal = bill.billTable.reduce(
      (acc: number, item: BillTableType) => {
        if (!item.quantity || !item.rate) return acc;
        return acc + item.quantity * item.rate;
      },
      0
    );
    subTotalsTotal += billSubTotal;
  });
  let contigency = 0.05 * subTotalsTotal;

  const bills = getValues().bill;

  bills.forEach((item: { billTable: any[]; subTotal: any }) => {
    const subtotal = item.billTable.reduce((acc, curr) => {
      return acc + curr.quantity * curr.rate;
    }, 0);
    item.subTotal = subtotal;
  });
  const totalSum = bills.reduce((acc: any, item: { subTotal: any }) => {
    return acc + item.subTotal;
  }, 0);

  let jagedoFee = 0.09 * totalSum;
  let payableToserviceProvider = totalSum - jagedoFee;

  return (
    <>
      <div className="relative rounded-lg border border-muted bg-gray-0 px-2 pb-12 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
        <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
          Bill Summary
        </p>

        <div className="grid grid-cols-4 gap-2 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
          <TableHeaderCell className="col-span-1 flex items-center justify-center py-2 ps-4">
            <Text className="text-center font-semibold text-gray-500">
              BILL NO.
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 flex items-center justify-center py-2">
            <Text className="text-center font-semibold text-gray-500">
              DESCRIPTION
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-1 flex items-center justify-center py-2">
            <Text className="text-center font-semibold text-gray-500">
              AMOUNT
            </Text>
          </TableHeaderCell>
        </div>

        <ul>
          <>
            {values?.bill.map((field: BillType, index: number) => {
              subTotal = watch(`bill.${index}.billTable`).reduce(
                (acc: number, item: BillTableType) => {
                  if (!item.quantity || !item.rate) return acc;
                  return acc + item.quantity * item.rate;
                },
                0
              );

              return (
                <Fragment key={`summary-table-${index}`}>
                  <li /*id={field.id}*/>
                    <div className="group grid min-h-10 grid-cols-4 gap-0 border-b border-muted dark:border-muted/20">
                      <div className="col-span-1 w-full p-2 pt-3 text-center text-gray-900 dark:text-gray-0">
                        {index + 1}
                      </div>

                      <div className="col-span-2 py-2 pt-3 text-center">
                        {field.billTableTitle}
                      </div>

                      <div className="col-span-1 py-2 pb-4 pt-3 text-center">
                        {/* {subTotal} */}
                        {subTotal ? `${subTotal}` : '--'}
                        {/* {amount} */}
                      </div>
                    </div>
                  </li>
                </Fragment>
              );
            })}
            <div className="w-full divide-y border-b dark:divide-muted/20">
              {/* <div className="grid grid-cols-4 dark:divide-muted/20"> */}
              {/* <div className='col-span-1 '></div> */}
              {/* <div className='col-span-3 divide-y'> */}

              <div className="grid grid-cols-2 items-center gap-2 py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  Total
                </div>
                <div className="text-center font-semibold text-gray-900 dark:text-gray-0">
                  {subTotalsTotal}
                </div>
              </div>

              {/* <div className="grid grid-cols-2 items-center gap-2 py-4">
                    <div className='col-span-1 ps-6 font-semibold text-center'>
                        WHT 5%
                    </div>
                    <div className="text-center text-gray-900 dark:text-gray-0">
                        100,000
                    </div>
                </div> */}

              <div className="grid grid-cols-2 items-center gap-2 py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  JaGedo
                </div>
                <div className="text-center text-gray-900 dark:text-gray-0">
                  {jagedoFee}
                </div>
              </div>

              <div className="grid grid-cols-2 items-center gap-2 py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  Payable To Service Provider
                </div>
                <div className="text-center font-semibold text-gray-900 dark:text-gray-0">
                  {payableToserviceProvider}
                </div>
              </div>

              {/* </div> */}
            </div>
          </>
        </ul>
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
