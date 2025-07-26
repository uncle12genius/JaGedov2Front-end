'use client';

import { Button, Input, Loader, Text } from 'rizzui';
import { Fragment } from 'react';
import cn from '@/utils/class-names';
import { DragEndEvent } from '@dnd-kit/core';
// import { createId } from '@paralleldrive/cuid2';
// import { QuoteInput } from './quote-forms/quote-input';
import dynamic from 'next/dynamic';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { SortableList } from '@/components/dnd-sortable/dnd-sortable-list';
import {
  PiPlusCircle,
  PiTrashBold,
  PiArrowsOutCardinalBold,
} from 'react-icons/pi';
import {
  category,
  subCategory,
} from '@/app/shared/service-provider/profile/create-profile/contractor/data';
// import { ContractorProfileSchema } from '@/utils/validators/custom-profile.schema';
// import UploadZone from '@/components/ui/file-upload/upload-zone';
import UploadButton from '@/app/shared/upload-button/upload-btn';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

// dynamic import Select component from rizzui
const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => (
    <div className="grid h-10 place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

// type FormProps = {
//     register: UseFormRegister<ContractorProfileSchema>
//     control: Control<ContractorProfileSchema>
//     errors: FieldErrors<ContractorProfileSchema>
// }

type CategoryOption = {
  value: string;
  label: string;
};

export default function CategoriesTable() {
  const {
    control,
    register,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove, move } = useFieldArray({
    control: control,
    name: 'categoriesTable',
  });

  const isDuplicateCategory = (newCategory: string) => {
    const values = getValues('categoriesTable');
    return values.some(
      (item: { category: string }) => item.category === newCategory
    );
  };

  // Add new item with duplicate check
  const handleAddItem = () => {
    const newCategory = ''; // Start with an empty category for the new item

    if (!isDuplicateCategory(newCategory)) {
      append({
        id: uuidv4(),
        category: newCategory,
        subCategory: '',
        ncaCard: '',
      });
    } else {
      toast.error('Please select Category before proceeding!.');
    }
  };

  function handleChange(event: DragEndEvent) {
    const { active, over } = event;
    if (!active || !over) return;
    const oldIndex = fields.findIndex((item) => item.id === active.id);
    const newIndex = fields.findIndex((item) => item.id === over.id);
    move(oldIndex, newIndex);
  }

  // Function to log values
  function logValues() {
    const values = getValues('categoriesTable');
  }

  return (
    <div className="@container">
      <div className="">
        <div className="grid grid-cols-7 gap-2 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
          <TableHeaderCell className="col-span-1 py-2 ps-4">
            <Text className="text-start font-semibold text-gray-500">No.</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 py-2">
            <Text className="text-start font-semibold text-gray-500">
              Category
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 py-2">
            <Text className="text-start font-semibold text-gray-500">
              Class
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 py-2">
            <Text className="text-start font-semibold text-gray-500">
              Certificate
            </Text>
          </TableHeaderCell>
        </div>

        <ul className="relative">
          <SortableList items={fields} onChange={handleChange}>
            {fields?.map((field, index) => {
              return (
                <Fragment key={`categories-table-${field.id}`}>
                  <SortableList.Item id={field.id}>
                    <div className="group grid min-h-10 grid-cols-7 gap-0 border-b border-muted dark:border-muted/20">
                      <div className="col-span-1 ms-4 p-2 pb-4">
                        <Text className="text-start font-semibold text-gray-500">
                          {index + 1}
                        </Text>
                      </div>

                      <div className="col-span-2 p-2">
                        <Controller
                          control={control}
                          name={`categoriesTable.${index}.category`}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              placeholder="Select Category"
                              options={category} // Your category options
                              onChange={(selected: CategoryOption) => {
                                if (isDuplicateCategory(selected.value)) {
                                  toast.error(
                                    'This category has already been added.'
                                  );
                                } else {
                                  onChange(selected.value); // Set the category if no duplicate
                                }
                              }}
                              value={value}
                            />
                          )}
                        />
                      </div>

                      <div className="col-span-2 p-2 pb-4">
                        <Controller
                          control={control}
                          name={`categoriesTable.${index}.subCategory`}
                          render={({ field: { value, onChange } }) => (
                            <Select
                              dropdownClassName="!z-10"
                              inPortal={false}
                              placeholder="Select Class"
                              size="lg"
                              selectClassName="font-medium text-sm"
                              options={subCategory}
                              onChange={onChange}
                              value={value}
                              getOptionValue={(option) => option.value}
                              displayValue={(selected) =>
                                subCategory?.find((r) => r.value === selected)
                                  ?.label ?? ''
                              }
                            />
                          )}
                        />
                      </div>

                      <div className="relative col-span-2 p-2">
                        <UploadButton
                          labelText={`Category ${index + 1}`}
                          htmlFor={`category_${field.id}`} // Ensure a unique htmlFor
                          userId={uuidv4()} // Assign unique ID to each UploadButton
                          onUploadSuccess={(url) => {
                            setValue(`categoriesTable.${index}.ncaCard`, url); // Save the URL for each row's upload
                          }}
                        />
                        <div className="absolute end-0 top-0 hidden translate-x-full grid-cols-1 gap-0 overflow-hidden rounded-md border bg-white shadow-[0px_1px_4px_rgba(0,0,0,0.16)] group-hover:grid dark:border-muted/20">
                          <SortableList.DragHandle className="flex h-auto w-full items-center justify-center p-1.5 text-lg hover:bg-gray-100 dark:text-gray-50 dark:hover:bg-gray-700">
                            <PiArrowsOutCardinalBold className="size-4" />
                          </SortableList.DragHandle>
                          <button
                            type="button"
                            className="flex h-full w-full items-center justify-center p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700"
                            onClick={() => remove(index)}
                          >
                            <PiTrashBold className="size-4 text-red-dark dark:text-red" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </SortableList.Item>
                </Fragment>
              );
            })}
          </SortableList>
        </ul>

        <div className="relative">
          <Button
            type="button"
            variant="text"
            className="absolute bottom-0 start-0 translate-y-full gap-2 ps-0 active:enabled:translate-y-full dark:text-gray-400"
            onClick={handleAddItem}
          >
            <PiPlusCircle className="size-5" />
            Add Item
          </Button>
        </div>
      </div>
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
