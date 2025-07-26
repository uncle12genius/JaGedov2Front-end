'use client';

import { Fragment } from 'react';
import { useFormContext } from 'react-hook-form';
import ViewBillTable from './view-bill-table';
import { Collapse, Tab } from 'rizzui';
import {
  BillTableType,
  BillType,
} from '@/utils/create-contractor-quotation.schema';
import ViewBillSummary from './view-bill-summary';
import ViewSubmissions from './view-submissions';
// import { usePathname } from 'next/navigation';


export default function ViewBill() {
  const { getValues, watch } = useFormContext();
  // const pathname = usePathname()

  const values = getValues();

  const billArray = values?.bill || [];

  const subtotalContinued = billArray.reduce((acc: any, item: any) => {
    return (acc += item.subTotal);
  }, 0);

  // Calculate the middle index
  const middleIndex = Math.ceil(billArray.length / 2);

  // Split the array into two sections
  const firstHalf = billArray.slice(0, middleIndex);
  const secondHalf = billArray.slice(middleIndex);
  let secondHalfInitIndex = middleIndex;


  return (
    <>
      <Tab>
        <Tab.List>
          <Tab.ListItem>Bills</Tab.ListItem>
          <Tab.ListItem>Bills (Cont.)</Tab.ListItem>
          <Tab.ListItem>Bill Summary</Tab.ListItem>
          <Tab.ListItem>Submissions</Tab.ListItem>
        </Tab.List>

        <Tab.Panels>
          <Tab.Panel>
            {firstHalf.map((field: BillType, index: number) => {
              let subTotal = watch(`bill.${index}.billTable`).reduce(
                (acc: number, item: BillTableType) => {
                  if (!item.quantity || !item.rate) return acc;
                  return acc + item.quantity * item.rate;
                },
                0
              );

              return (
                <Fragment key={`bill-${index}`}>
                  <div className="mt-4">
                    <div className="rounded-lg border border-muted bg-gray-0 px-2 pb-8 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
                      <div>
                        <div className="flex justify-between">
                          <div className="flex">
                            <p className="mb-4 px-4 text-lg font-semibold">
                              Bill No. {index + 1} :
                            </p>
                            <p className="text-lg font-semibold">
                              {field.billTableTitle}
                            </p>

                          </div>
                        </div>
                      </div>

                      <ViewBillTable
                        index={index}
                        billTableValues={field.billTable}
                      />

                      <div className="ms-auto w-full max-w-xs divide-y dark:divide-muted/20">
                        <div className="grid grid-cols-2 items-center gap-2 pt-4">
                          <div className="font-semibold">Subtotal:</div>
                          <div className="text-center font-semibold dark:text-gray-0">
                            {subTotal ? subTotal : 25000}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Fragment>
              );
            })}
          </Tab.Panel>

          <Tab.Panel>
            {secondHalf.map((field: BillType, index: number) => {
              let subTotal = watch(`bill.${index}.billTable`).reduce(
                (acc: number, item: BillTableType) => {
                  if (!item.quantity || !item.rate) return acc;
                  return acc + item.quantity * item.rate;
                },
                0
              );

              secondHalfInitIndex += 1;

              return (
                <Fragment key={`bill-${index}`}>
                  <div className="mt-4">
                    <div className="rounded-lg border border-muted bg-gray-0 px-2 pb-8 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
                      <div>
                        <div className="flex justify-between">
                          <div className="flex">
                            {/* <p className="mb-4 ps-4 text-lg text-gray-700 font-semibold">Bill No. {index + 1}:</p> */}
                            {/* <QuoteInput
                                                        inputClassName="[&_input]:text-gray-700 font-semibold text-lg mb-4 w-24 px-0 ps-4"
                                                        placeholder="0"
                                                        value={`Bill No. ${index + 1} :`}
                                                    /> */}
                            <p className="mb-4 px-4 text-lg font-semibold">
                              Bill No. {secondHalfInitIndex} :
                            </p>
                            <p className="text-lg font-semibold">
                              {field.billTableTitle}
                            </p>
                          </div>
                        </div>
                      </div>

                      <ViewBillTable
                        index={index}
                        billTableValues={field.billTable}
                      />

                      <div className="ms-auto w-full max-w-xs divide-y dark:divide-muted/20">
                        <div className="grid grid-cols-2 items-center gap-2 pt-4">
                          <div className="font-semibold">Subtotal:</div>
                          <div className="text-center font-semibold dark:text-gray-0">
                            {subtotalContinued ? subtotalContinued : 0}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Fragment>
              );
            })}
          </Tab.Panel>

          <Tab.Panel>
            <ViewBillSummary />
          </Tab.Panel>

          <Tab.Panel>
            <ViewSubmissions />
          </Tab.Panel>
        </Tab.Panels>
      </Tab>
      <div className="mt-4"></div>
    </>
  );
}
