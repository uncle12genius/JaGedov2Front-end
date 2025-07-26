import { Button, Text, Title, Input } from 'rizzui';
import { PiCloudArrowDown } from 'react-icons/pi';
import axios from 'axios';
import cn from '@/utils/class-names';

interface Props {
  data: Record<string, string | null>;
  className?: string;
  dataChunkSize: number;
  editMode: boolean;
}

const ProfileChunkedGrid: React.FC<Props> = ({
  data,
  className,
  dataChunkSize,
  editMode,
}) => {
  const dataArray = Object.entries(data);

  const chunkArray = (array: [string, string | null][], chunkSize: number) => {
    const result = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      result.push(array.slice(i, i + chunkSize));
    }
    return result;
  };

  console.log('dataArray:', dataArray);
  console.log(data, 'data');

  const chunkedData = chunkArray(dataArray, dataChunkSize);

  const isDownloadableFile = (value: string | null) =>
    value ? /\.(jpeg|jpg|gif|png|webp|pdf|docx?|xlsx?)$/i.test(value) : false;

  const getFileExtension = (url: string) => {
    return url.split('.').pop() || '';
  };

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await axios.get(url, { responseType: 'blob' });
      const extension = getFileExtension(url);
      const blob = new Blob([response.data], {
        type: response.headers['content-type'],
      });

      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', `${name}.${extension}`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  if (dataArray.length === 0) {
    return (
      <div className="rounded-lg bg-gray-0 p-4 dark:bg-gray-50">
        <div className="text-center text-gray-500">No uploads available</div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-gray-0 dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
      <div
        className={cn(
          !className &&
            'grid grid-cols-1 gap-6 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-1',
          className
        )}
      >
        {chunkedData.map((chunk, columnIndex) => (
          <ul
            key={columnIndex}
            className="grid max-w-full grid-cols-2 justify-between gap-6 gap-x-4 rounded-lg bg-gray-0"
          >
            {chunk.map(([key, value], itemIndex) => (
              <div key={itemIndex} className="flex items-center">
                <div className="flex w-[calc(100%-44px)] items-center justify-between gap-2">
                  {editMode ? (
                    <div>
                      <Title
                        as="h4"
                        className="mb-1 whitespace-nowrap text-sm font-semibold"
                      >
                        {key}
                      </Title>
                      <Input
                        placeholder="Value"
                        size="lg"
                        inputClassName="text-sm"
                        defaultValue={value || ''}
                        className="[&>label>span]:font-medium"
                      />
                    </div>
                  ) : (
                    <div>
                      <Title
                        as="h4"
                        className="mb-1 whitespace-nowrap text-sm font-semibold"
                      >
                        {key}
                      </Title>
                      {value ? (
                        isDownloadableFile(value) ? (
                          <div className="flex items-center gap-2">
                            <Text className="text-gray-500">
                              {value.split('/').pop()}
                            </Text>{' '}
                            {/* Displaying the filename only */}
                            <Button
                              variant="text"
                              onClick={() => handleDownload(value, key)}
                              className="group text-sm font-bold text-gray-500"
                            >
                              <PiCloudArrowDown className="h-6 w-6 text-gray-500 group-hover:text-blue-500" />
                            </Button>
                          </div>
                        ) : (
                          <div className="text-gray-500">{value}</div>
                        )
                      ) : (
                        <div className="text-gray-400">Not uploaded</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default ProfileChunkedGrid;
