'use client';

import { useRef } from 'react';
import { Link } from 'react-scroll';
import { Title, Text, Button } from 'rizzui';
import cn from '@/utils/class-names';
import dynamic from 'next/dynamic';
import { useModal } from '@/app/shared/modal-views/use-modal';
import { PiArrowDownBold, PiTriangle } from 'react-icons/pi';
const FileUpload = dynamic(() => import('@/app/shared/commons/file-upload'), {
  ssr: false,
});

const statusColors: {
  [key: string]: string;
} = {
  approved: 'text-green',
  reviewed: 'text-green',
  'pending approval': 'text-orange',
  canceled: 'text-red',
  active: 'text-blue',
};

export default function Timeline({
  data,
  className,
  showmoreButton = false,
  order = 'asc',
}: {
  data: object[];
  className?: string;
  showmoreButton?: boolean;
  order?: 'asc' | 'desc';
}) {
  const buttonEl = useRef<HTMLDivElement>(null!);
  function handleScrollPosition(e: any) {
    buttonEl.current.scrollLeft = e.target.offsetLeft - 30;
  }

  const { openModal } = useModal();

  return (
    <>
      <div
        className={cn('relative flex justify-between @container', className)}
      >
        {data.map((timeline: any, index: number) => (
          <div
            className="flex flex-grow items-start justify-between"
            key={`timeline-${index}`}
          >
            <div
              className={cn(
                'relative flex-grow border-t border-muted py-5 pr-10 ps-10 before:absolute before:-left-[3px] before:-top-[3px] before:h-1.5 before:w-1.5 before:rounded-full before:bg-gray-200 dark:border-gray-700 dark:before:bg-gray-900 rtl:before:-right-[3px]',
                index !== 0 && 'before:hidden',
                index === data.length - 1 && 'before:left-auto before:block'
              )}
            >
              <span className="absolute -top-[1px] flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-gray-0 dark:bg-gray-50 rtl:-right-3">
                {timeline.icon ? (
                  timeline.icon
                ) : order === 'asc' ? (
                  <PiTriangle className="h-5 w-5 rotate-180" />
                ) : (
                  <PiTriangle className="h-5 w-5" />
                )}
              </span>
              <Title
                as="h3"
                className={cn(
                  'mb-3 flex items-center text-base font-semibold',
                  timeline.status
                    ? statusColors[timeline.status]
                    : 'text-gray-900'
                )}
              >
                {timeline.title}
              </Title>
              <div className="relative -ms-10">
                <div className="ps-10">
                  <Text className=" text-sm font-normal leading-loose text-gray-500">
                    {timeline.text}
                    {`${timeline.date} `}
                    <Text
                      as="span"
                      className={cn(
                        'block font-medium',
                        timeline.status
                          ? statusColors[timeline.status]
                          : 'text-gray-900'
                      )}
                    >
                      {timeline.hightlightedText}
                    </Text>{' '}
                    {/* {`${timeline.date} ${timeline.time}`} */}
                  </Text>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
