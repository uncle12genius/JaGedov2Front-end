import { Title, Text } from 'rizzui';
import cn from '@/utils/class-names';

type WelcomeBannerTypes = {
  title: React.ReactNode;
  description?: string;
  media?: React.ReactElement;
  contentClassName?: string;
  className?: string;
};

export default function WelcomeBanner({
  title,
  description,
  media,
  children,
  contentClassName,
  className,
}: React.PropsWithChildren<WelcomeBannerTypes>) {
  return (
    <div
      className={cn(
        'relative flex items-center justify-between rounded-lg bg-gray-100/60 p-4 dark:bg-gray-100 sm:p-6 lg:p-7',
        className
      )}
    >
      <div className={cn(contentClassName)}>
        <Title as="h2" className="mb-2 text-2xl sm:mb-2 md:text-3xl">
          {title}
        </Title>
        {description && (
          <Text className="mb-2 text-sm leading-[1.6] text-gray-700 sm:mb-2 sm:text-base md:mb-4 lg:mb-10">
            {description}
          </Text>
        )}
        {children}
      </div>
      {media && <div>{media}</div>}
    </div>
  );
}
