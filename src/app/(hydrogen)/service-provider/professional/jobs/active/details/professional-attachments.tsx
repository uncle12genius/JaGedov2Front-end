import { Button, Text } from 'rizzui';
import { PiCloudArrowDown } from 'react-icons/pi';
import axios from 'axios'; // Import axios for HTTP requests
import { useSession } from 'next-auth/react';

interface Attachment {
  name: string;
  url: string;
}

interface ViewAttachmentsProps {
  attachments: Attachment[];
}

const ViewProfessionalAttachments: React.FC<ViewAttachmentsProps> = ({
  attachments,
}) => {
  const { data: session } = useSession();

  const userRole = session?.user.metadata.role;
  const capitalizedUserRole =
    userRole.charAt(0).toUpperCase() + userRole.slice(1);

  const handleDownload = async (url: string, name: string) => {
    try {
      const response = await axios.get(url, {
        responseType: 'blob',
      });

      // Determine the file extension based on the Content-Type header
      const contentType = response.headers['content-type'];
      let fileExtension = '';

      if (contentType.includes('image/png')) {
        fileExtension = 'png';
      } else if (contentType.includes('image/jpeg')) {
        fileExtension = 'jpg';
      } else if (contentType.includes('image/gif')) {
        fileExtension = 'gif';
      } else if (contentType.includes('application/pdf')) {
        fileExtension = 'pdf';
      } // Add other types as necessary

      // Create a URL for the Blob data
      const blobUrl = window.URL.createObjectURL(new Blob([response.data]));

      // Create a temporary anchor element to trigger the download
      const link = document.createElement('a');
      link.href = blobUrl;
      link.setAttribute('download', `${name}.${fileExtension || 'bin'}`); // Use the appropriate file extension
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link); // Clean up the DOM

      // Revoke the Blob URL after the download
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Error downloading file:', error);
    }
  };

  return (
    <div className="relative mb-4 mt-4 rounded-lg border border-muted bg-gray-0 px-2 pb-10 pt-6 shadow-md dark:bg-gray-50 sm:rounded-sm lg:rounded-xl xl:rounded-2xl">
      <p className="mb-4 ps-4 text-lg font-semibold text-gray-900">
        {capitalizedUserRole} Active Jobs Attachments
      </p>

      {attachments.length === 0 ? (
        <p className="text-center text-gray-500">No attachments available</p>
      ) : (
        <>
          {/* Table Header */}
          <div className="grid grid-cols-3 gap-0 border-b border-muted p-2 dark:border-muted/20">
            <div className="col-span-1 text-center font-semibold text-gray-900">
              #
            </div>
            <div className="col-span-1 text-center font-semibold text-gray-900">
              Attachment Name
            </div>
            <div className="col-span-1 text-center font-semibold text-gray-900">
              Download
            </div>
          </div>

          {/* Table Body */}
          {attachments.map((attachment, index) => (
            <div
              key={index}
              className="grid grid-cols-3 gap-0 border-b border-muted dark:border-muted/20"
            >
              <div className="col-span-1 p-2 text-center">{index + 1}</div>
              <div className="col-span-1 p-2 text-center">
                <Text className="font-semibold text-gray-900">
                  {attachment.name}
                </Text>
              </div>
              <Button
                variant="text"
                onClick={() => handleDownload(attachment.url, attachment.name)}
                className="group col-span-1 p-2 text-sm font-bold leading-loose text-gray-500"
              >
                <PiCloudArrowDown className="h-6 w-6 text-gray-500 group-hover:text-blue-500" />
              </Button>
            </div>
          ))}
        </>
      )}
    </div>
  );
};

export default ViewProfessionalAttachments;
