'use client';

import { Button, Text } from 'rizzui';
import { Fragment } from 'react';
import cn from '@/utils/class-names';
import { DragEndEvent } from '@dnd-kit/core';
// import { createId } from '@paralleldrive/cuid2';
import { QuoteInput } from '../quote-forms/quote-input';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { SortableList } from '@/components/dnd-sortable/dnd-sortable-list';
import {
  PiPlusCircle,
  PiTrashBold,
  PiArrowsOutCardinalBold,
} from 'react-icons/pi';
import { usePathname } from 'next/navigation';
import {
  CREATE_QUOTATION_DEFAULT_VALUE,
  FirstTableType,
  SecondTableType,
} from '@/utils/create-quotation.schema';

export default function ThirdTable() {
  const { control, register, watch } = useFormContext();
  const pathname = usePathname();
  const standardTwo = pathname.includes('standard-two');

  const keys = ['professionalFees', 'expenses'];
  const fieldNames = ['Professional Fees', 'Total Expenses'];

  let totalExpenses = watch(`secondTable`).reduce(
    (acc: number, item: SecondTableType) => {
      return acc + item.amount;
    },
    0
  );

  let subTotal = watch(`firstTable`).reduce(
    (acc: number, item: FirstTableType) => {
      if (!item.numberOfHours || !item.ratePerHour) return acc;
      return acc + item.numberOfHours * item.ratePerHour;
    },
    0
  );

  let grandTotal = totalExpenses + subTotal;
  // let wht = 0.05 * grandTotal;
  // let withholdingTax = 0.05 * grandTotal;
  let jagedoComm = 0.3 * grandTotal;
  let spPayable = grandTotal - jagedoComm;

  return (
    <div className="relative rounded-lg border border-muted bg-gray-0 px-2 pb-10 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
      <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
        Payment Breakdown
      </p>

      <div className="grid grid-cols-4 gap-4 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
        <TableHeaderCell className="col-span-1 flex items-center justify-center py-2 ps-4">
          <Text className="text-center font-semibold text-gray-500">NO.</Text>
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
        <Fragment>
          <>
            <div className="group grid min-h-10 grid-cols-4 gap-0 border-b border-muted dark:border-muted/20">
              <div className="col-span-1 w-full p-2 pt-3 text-center text-gray-900 dark:text-gray-0">
                1
              </div>
              <div className="col-span-2 py-2 pt-3 text-center">
                Professional Fees
              </div>
              <div className="col-span-1 p-2 pb-4">
                <QuoteInput
                  type="number"
                  placeholder="0"
                  inputClassName="[&_input]:text-center"
                  value={subTotal}
                  {...register(`thirdTable.expenses`, {
                    valueAsNumber: true,
                  })}
                />
              </div>
            </div>

            <div className="group grid min-h-10 grid-cols-4 gap-0 border-b border-muted dark:border-muted/20">
              <div className="col-span-1 w-full p-2 pt-3 text-center text-gray-900 dark:text-gray-0">
                2
              </div>
              <div className="col-span-2 py-2 pt-3 text-center">
                Other Expenses
              </div>
              <div className="col-span-1 p-2 pb-4">
                <QuoteInput
                  type="number"
                  placeholder="0"
                  inputClassName="[&_input]:text-center"
                  value={totalExpenses}
                  {...register(`thirdTable.professionalFees`, {
                    valueAsNumber: true,
                  })}
                />
              </div>
            </div>
            <div className="w-full divide-y border-b dark:divide-muted/20">
              <div className="grid grid-cols-2 gap-2 py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  Grand Total
                </div>
                <div className="text-center text-gray-900 dark:text-gray-0">
                  <QuoteInput
                    type="number"
                    placeholder="0"
                    inputClassName="[&_input]:text-center"
                    value={grandTotal}
                    {...register(`thirdTable.totalAmount`, {
                      valueAsNumber: true,
                    })}
                  />
                </div>
              </div>

              {/* <div className="grid grid-cols-2 gap-2 border-t py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  WHT 5%
                </div>
                <div className="text-center text-gray-900 dark:text-gray-0">
                  <QuoteInput
                    type="number"
                    placeholder="5%"
                    inputClassName="[&_input]:text-center"
                    value={wht}
                    {...register(`thirdTable.withholdingTax`, {
                      valueAsNumber: true,
                    })}
                  />
                </div>
              </div> */}

              <div className="grid grid-cols-2 gap-2 border-t py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  JaGedo
                </div>
                <div className="text-center text-gray-900 dark:text-gray-0">
                  <QuoteInput
                    type="number"
                    placeholder="0"
                    inputClassName="[&_input]:text-center"
                    value={jagedoComm}
                    {...register(`thirdTable.jagedoCommission`, {
                      valueAsNumber: true,
                    })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 border-t py-4">
                <div className="col-span-1 ps-6 text-center font-semibold">
                  Payable To Service Provider
                </div>
                <div className="text-center text-gray-900 dark:text-gray-0">
                  <QuoteInput
                    type="number"
                    placeholder="0"
                    inputClassName="[&_input]:text-center"
                    value={spPayable}
                    {...register(`thirdTable.payableToServiceProvider`, {
                      valueAsNumber: true,
                    })}
                  />
                </div>
              </div>
            </div>
          </>
        </Fragment>
      </ul>
    </div>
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
