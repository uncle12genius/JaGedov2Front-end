'use client';

import { Button, Input, Loader, Text } from 'rizzui';
import { Fragment, useState } from 'react';
import cn from '@/utils/class-names';
import { DragEndEvent } from '@dnd-kit/core';
import dynamic from 'next/dynamic';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { SortableList } from '@/components/dnd-sortable/dnd-sortable-list';
import {
  PiPlusCircle,
  PiTrashBold,
  PiArrowsOutCardinalBold,
} from 'react-icons/pi';
import CustomUploadZone from '@/components/ui/file-upload/custom-upload-zone';
import UploadButton from '@/app/shared/upload-button/upload-btn';
import { useSession } from 'next-auth/react';
import { v4 as uuidv4 } from 'uuid';

const Select = dynamic(() => import('rizzui').then((mod) => mod.Select), {
  ssr: false,
  loading: () => (
    <div className="grid h-10 place-content-center">
      <Loader variant="spinner" />
    </div>
  ),
});

export default function AdminAttachments({
  onUploadsUpdate,
}: {
  onUploadsUpdate: any;
}) {
  const {
    control,
    register,
    getValues,
    setValue,
    formState: { errors },
  } = useFormContext();
  const { fields, append, remove, move } = useFieldArray({
    control: control,
    name: 'attachmentsTable',
  });

  const user = useSession();
  const [uploads, setUploads] = useState<Record<number, string | null>>({});

  const handleUpload = (index: number, url: string) => {
    const newUploads = { ...uploads, [index]: url };
    setUploads(newUploads);

    // Notify parent about the updated uploads
    const currentUploads = getValues().attachmentsTable;
    onUploadsUpdate(currentUploads); // Pass current attachments data

    setValue(`attachmentsTable.${index}.attachment`, url);
  };

  function handleChange(event: DragEndEvent) {
    const { active, over } = event;
    if (!active || !over) return;
    const oldIndex = fields.findIndex((item) => item.id === active.id);
    const newIndex = fields.findIndex((item) => item.id === over.id);
    move(oldIndex, newIndex);
  }

  // Ensure uniqueness when adding new items
  const addNewAttachment = () => {
    append({
      id: uuidv4(), // Generate a unique ID
      docName: '',
      attachment: '',
    });
  };

  return (
    <div className="@container">
      <div className="rounded-lg border border-muted bg-gray-0 px-2 pb-16 pt-6 dark:bg-gray-50">
        <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
          Attachments
        </p>

        <div className="grid grid-cols-5 gap-2 rounded-t-md bg-gray-100 p-2 dark:bg-gray-900">
          <TableHeaderCell className="col-span-1 py-2 ps-4">
            <Text className="text-start font-semibold text-gray-500">No.</Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 py-2">
            <Text className="text-start font-semibold text-gray-500">
              Document Name
            </Text>
          </TableHeaderCell>

          <TableHeaderCell className="col-span-2 py-2">
            <Text className="text-start font-semibold text-gray-500">
              Attachment
            </Text>
          </TableHeaderCell>
        </div>

        <ul className="relative">
          <SortableList items={fields} onChange={handleChange}>
            {fields.map((field, index) => (
              <Fragment key={`attachments-table-${index}`}>
                <SortableList.Item id={field.id}>
                  <div className="group grid min-h-10 grid-cols-5 gap-0 border-b border-muted dark:border-muted/20">
                    <div className="col-span-1 ms-4 p-2 pb-4">
                      <Text className="text-start font-semibold text-gray-500">
                        {index + 1}
                      </Text>
                    </div>

                    <div className="col-span-2 p-2 pb-4">
                      <Input
                        placeholder="Add a name for the doc"
                        size="lg"
                        inputClassName="text-sm"
                        {...register(`attachmentsTable.${index}.docName`, {
                          required: 'Document name is required',
                        })}
                        className="[&>label>span]:font-medium"
                      />
                      {(errors.attachmentsTable as any)?.[index]?.docName && (
                        <Text className="text-xs text-red-500">
                          {
                            (errors.attachmentsTable as any)[index].docName
                              .message
                          }
                        </Text>
                      )}
                    </div>

                    <div className="relative col-span-2 p-2">
                      <UploadButton
                        userId={user?.data?.user?.id ?? ''}
                        labelText={`file`}
                        htmlFor={`attachmentsTable.${index}.docName`}
                        onUploadSuccess={(url) => handleUpload(index, url)}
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
            ))}
          </SortableList>
        </ul>

        <div className="relative">
          <Button
            type="button"
            variant="text"
            className="absolute bottom-0 start-0 translate-y-full gap-2 ps-0 active:enabled:translate-y-full dark:text-gray-400"
            onClick={addNewAttachment}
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
