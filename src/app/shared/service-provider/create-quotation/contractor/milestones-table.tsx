'use client';

import { Button, Text } from 'rizzui';
import { Fragment } from 'react';
import cn from '@/utils/class-names';
import { DragEndEvent, UniqueIdentifier } from '@dnd-kit/core';
import { QuoteInput } from '../quote-forms/quote-input';
import {
  useFieldArray,
  UseFieldArrayMove,
  useFormContext,
} from 'react-hook-form';
import { SortableList } from '@/components/dnd-sortable/dnd-sortable-list';

export default function MilestonesTable() {
  const { control, register, getValues } = useFormContext();
  const milestonesTable = useFieldArray({
    control,
    name: 'milestonesTable',
  });

  const milestonesTable2 = useFieldArray({
    control,
    name: 'milestonesTable2',
  });

  const milestonesTable3 = useFieldArray({
    control,
    name: 'milestonesTable3',
  });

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

  function handleChange(event: DragEndEvent) {
    const { active, over } = event;
    if (!active || !over) return;
    const oldIndex = fields.findIndex(
      (item: { id: UniqueIdentifier }) => item.id === active.id
    );
    const newIndex = fields.findIndex(
      (item: { id: UniqueIdentifier }) => item.id === over.id
    );
    move(oldIndex, newIndex);
  }

  let fields: any[], move: UseFieldArrayMove;

  if (totalSum <= 1000000) {
    fields = milestonesTable.fields;
    move = milestonesTable.move;
    getValues().milestonesTable.map((item: any) => {
      item.amount = Math.ceil(totalSum / 2);
    });
    return renderMilestonesTable(
      fields,
      register,
      handleChange,
      'milestonesTable',
      Math.ceil(totalSum / 2)
    );
  } else if (totalSum <= 6000000) {
    fields = milestonesTable2.fields;
    move = milestonesTable2.move;
    getValues().milestonesTable2.map((item: any) => {
      item.amount = Math.ceil(totalSum / 3);
    });
    return renderMilestonesTable(
      fields,
      register,
      handleChange,
      'milestonesTable2',
      Math.ceil(totalSum / 3)
    );
  } else {
    fields = milestonesTable3.fields;
    move = milestonesTable3.move;
    getValues().milestonesTable3.map((item: any) => {
      item.amount = Math.ceil(totalSum / 4);
    });
    return renderMilestonesTable(
      fields,
      register,
      handleChange,
      'milestonesTable3',
      Math.ceil(totalSum / 4)
    );
  }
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

const renderMilestonesTable = (
  fields: any[],
  register: any,
  handleChange: (event: DragEndEvent) => void,
  table_name: string,
  num: number
) => {
  return (
    <div className="relative mb-8 mt-8 rounded-lg border border-muted bg-gray-0 px-2 pb-10 pt-6 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
      <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
        Milestones
      </p>

      <div className="grid grid-cols-12 gap-4 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
        <TableHeaderCell className="col-span-2 py-2 ps-4">
          <p className="text-center font-semibold text-gray-500"></p>
        </TableHeaderCell>
        <TableHeaderCell className="col-span-2 py-2">
          <p className="text-center font-semibold text-gray-500">
            % DISBURSEMENT
          </p>
        </TableHeaderCell>
        <TableHeaderCell className="col-span-6 py-2">
          <p className="text-center font-semibold text-gray-500">
            MILESTONE ACTIVITY
          </p>
        </TableHeaderCell>
        <TableHeaderCell className="col-span-2 py-2">
          <p className="text-center font-semibold text-gray-500">
            AMOUNT (KES)
          </p>
        </TableHeaderCell>
      </div>

      <ul>
        <SortableList items={fields} onChange={handleChange}>
          {fields?.map((field, index) => (
            <Fragment key={`milestones-table-${index}`}>
              <SortableList.Item id={field.id}>
                <div className="group grid min-h-10 grid-cols-12 gap-0 border-b border-muted dark:border-muted/20">
                  <div className="col-span-2 py-2 pe-2 ps-4">
                    <QuoteInput
                      inputClassName="[&_input]:text-center"
                      placeholder="A"
                      {...register(`${table_name}.${index}.milestone`)}
                    />
                  </div>
                  <div className="col-span-2 p-2 pb-4">
                    <QuoteInput
                      inputClassName="[&_input]:text-center"
                      placeholder="50%"
                      {...register(
                        `${table_name}.${index}.percentageDisbursement`,
                        {
                          valueAsNumber: true,
                        }
                      )}
                    />
                  </div>
                  <div className="col-span-6 p-2">
                    <QuoteInput
                      placeholder="First Draft"
                      inputClassName="[&_input]:text-center"
                      {...register(
                        `${table_name}.${index}.milestoneActivity`
                      )}
                    />
                  </div>
                  <div className="col-span-2 p-2">
                    <QuoteInput
                      type="number"
                      placeholder="0"
                      inputClassName="[&_input]:text-center"
                      value={num}
                      readOnly
                      // {...register(`milestonesTable.${index}.amount`, {
                      //   valueAsNumber: true,
                      // })}
                    />
                  </div>
                </div>
              </SortableList.Item>
            </Fragment>
          ))}
        </SortableList>
      </ul>
    </div>
  );
};
