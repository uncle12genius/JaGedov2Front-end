import { useState, useRef } from 'react';
import axios from 'axios';
import {
  FaPaperclip,
  FaCheckCircle,
  FaTimes,
  FaCamera,
  FaImage,
} from 'react-icons/fa';
import toast from 'react-hot-toast';

interface UploadButtonProps {
  labelText: string;
  htmlFor: string;
  userId: string;
  onUploadSuccess: (url: string) => void;
}

const UploadButton: React.FC<UploadButtonProps> = ({
  labelText,
  htmlFor,
  userId,
  onUploadSuccess,
}) => {
  const [fileName, setFileName] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [fileUrl, setFileUrl] = useState<string>('');
  const [uploadSuccessful, setUploadSuccessful] = useState<boolean>(false);
  const [useCamera, setUseCamera] = useState<boolean>(true); // Toggle for camera or gallery
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileName(file.name);

      if (file.type.startsWith('image/')) {
        const resizedFile = await resizeImage(file);
        setSelectedFile(resizedFile);
      } else {
        setSelectedFile(file);
      }
      setUploadSuccessful(false);
    }
  };

  const resizeImage = (file: File) => {
    return new Promise<File>((resolve, reject) => {
      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        if (e.target && e.target.result) {
          img.src = e.target.result as string;
        }
      };

      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 1024;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              if (blob) {
                const resizedFile = new File([blob], file.name, {
                  type: file.type,
                });
                resolve(resizedFile);
              } else {
                reject(new Error('Canvas is empty'));
              }
            },
            file.type,
            0.7 // JPEG quality (optional)
          );
        }
      };

      img.onerror = () => {
        reject(new Error('Failed to load image for resizing'));
      };

      reader.readAsDataURL(file);
    });
  };

  const uploadFileToS3 = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    if (!selectedFile) {
      toast.error('Please select a file before uploading.');
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('userId', userId);

      const response = await axios.post('/api/upload-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const uploadedUrl = response.data.url;
      setFileUrl(uploadedUrl);
      setUploadSuccessful(true);
      onUploadSuccess(uploadedUrl);
      toast.success('File uploaded successfully!');
    } catch (error) {
      console.error('Error uploading file:', error);
      toast.error('Error uploading file.');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileDelete = () => {
    setFileName('');
    setSelectedFile(null);
    setUploadSuccessful(false);
    setFileUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleReUpload = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handleFileDelete();
  };

  return (
    <div className="mx-auto flex w-full min-w-min max-w-md flex-col items-center space-y-4 rounded-lg">
      <div className="flex w-full items-center">
        <label
          htmlFor={htmlFor}
          className={`flex cursor-pointer items-center space-x-2 rounded-lg border bg-gray-100 px-4 py-2 transition hover:bg-gray-200 ${
            uploadSuccessful ? 'pointer-events-none' : ''
          }`}
          style={{ width: '75%' }}
        >
          <FaPaperclip className="text-gray-600" />
          <span className="truncate text-gray-600 ">
            {fileName || `Attach ${labelText}`}
          </span>
          {selectedFile && !uploadSuccessful && (
            <button
              type="button"
              onClick={handleFileDelete}
              className={`ml-2  text-red-500 hover:text-red-700`}
              aria-label="Remove file"
            >
              <FaTimes />
            </button>
          )}
        </label>
        <input
          id={htmlFor}
          type="file"
          onChange={handleFileChange}
          className="hidden"
          required
          ref={fileInputRef}
          accept="image/*,application/pdf,.doc,.docx,.xls,.xlsx"
          capture={useCamera ? 'environment' : undefined}
          disabled={uploadSuccessful}
        />
        <div className="ml-1 flex-shrink-0">
          {!uploadSuccessful ? (
            <button
              className="w-full rounded-full bg-blue-600 px-2 py-1 text-sm text-white transition hover:bg-blue-500"
              onClick={uploadFileToS3}
              disabled={isUploading}
            >
              {isUploading ? 'Uploading...' : 'Upload'}
            </button>
          ) : (
            <button
              className="w-full rounded-full bg-yellow-600 px-2 py-1 text-sm text-white transition hover:bg-yellow-500"
              onClick={handleReUpload}
              type="button"
            >
              Re-upload
            </button>
          )}
        </div>
      </div>

      <button
        className="mt-4 text-sm text-blue-600 hover:underline"
        onClick={() => setUseCamera(!useCamera)}
      >
        {useCamera ? (
          <>
            <FaImage className="mr-1 inline-block" /> Use Gallery
          </>
        ) : (
          <>
            <FaCamera className="mr-1 inline-block" /> Use Camera
          </>
        )}
      </button>
    </div>
  );
};

export default UploadButton;
