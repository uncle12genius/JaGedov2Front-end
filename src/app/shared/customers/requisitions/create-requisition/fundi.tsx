'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { routes } from '@/config/routes';
import { DUMMY_ID } from '@/config/constants';
import { Button, Checkbox, Input, Select, Textarea, Loader } from 'rizzui'; // Import the Loader component
import Pricing from '@/app/shared/pricing-package/pricing';
import axios, { BASE_URL } from '@/lib/axios';
import FileUpload from '@/app/shared/uploading-images';
import { useSession } from 'next-auth/react';
import toast from 'react-hot-toast';
import { useUrls } from '@/app/context/urlsContext';
import { counties } from '@/data/counties';
import { serviceProviders } from '@/config/enums';
import CustomerAttachments from '@/app/(hydrogen)/customers/generate-invoice/customer-attachments';
import { FormProvider, useForm } from 'react-hook-form';

// Define the Option type
interface Option {
  label: string;
  value: string;
}

const GenerateInvoiceFundi: React.FC = () => {
  const methods = useForm();

  const { urls, clearUrls } = useUrls();
  const router = useRouter();
  const searchParams = useSearchParams();
  const metric = searchParams.get('metric') || '';
  const { data: session } = useSession();
  const [userId, setUserId] = useState<string | null>(null);
  const [description, setDescription] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [value, setValue] = useState<Option | null>(null);
  const [managed, setManaged] = useState<Option | null>(null);
  const [county, setCounty] = useState<Option | null>(null);
  const [subCounty, setSubCounty] = useState<Option | null>(null);
  const [village, setVillage] = useState<string>('');
  const [skill, setSkill] = useState<Option | null>(null);
  const [isCheckboxChecked, setIsCheckboxChecked] = useState<boolean>(false);
  const [isFormValid, setIsFormValid] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<{
    title: string;
    price: string;
  } | null>(null);

  // Handle plan selection from Pricing component
  const handlePlanSelect = (title: string, price: string) => {
    if (selectedPlan?.title !== title || selectedPlan?.price !== price) {
      setSelectedPlan({ title, price });
    }
  };

  const [uploads, setUploads] = useState([]);

  // This function will handle updates from the child component
  const handleUploadsUpdate = (
    updatedUploads: React.SetStateAction<never[]>
  ) => {
    setUploads(updatedUploads); // Update the parent component's state
  };

  const customerZohoId = session?.user.metadata.zohoid;
  const email = session?.user.email;
  const customerId = session?.user.userId;
  const phone = session?.user.metadata.phone;
  const customerName = `${session?.user.firstname} ${session?.user.lastname}`;

  const theCounty = Object.keys(counties).map((key) => ({
    label: key,
    value: key,
  }));

  const [selectedCounty, setSelectedCounty] = useState<
    keyof typeof counties | ''
  >('');

  // Get sub-county options dynamically based on the selected county
  const subCountyOptions = selectedCounty
    ? counties[selectedCounty]?.map((subCounty: any) => ({
        label: subCounty,
        value: subCounty,
      }))
    : [];

  const Skill: Option[] = [
    { label: 'Carpenter', value: 'Carpenter' },
    { label: 'Electrician', value: 'Electrician' },
    { label: 'Fitter', value: 'Fitter' },
    { label: 'Foreman', value: 'Foreman' },
    { label: 'Glass/Aluminium fitter', value: 'Glass/Aluminium fitter' },
    { label: 'Interior skimmer', value: 'Interior skimmer' },
    { label: 'Mason', value: 'Mason' },
    { label: 'Painter', value: 'Painter' },
    { label: 'Plumber', value: 'Plumber' },
    { label: 'Roofer', value: 'Roofer' },
    { label: 'Steel fixer', value: 'Steel fixer' },
    { label: 'Tile fixer', value: 'Tile fixer' },
    { label: 'Welder', value: 'Welder' },
  ];

  useEffect(() => {
    const id: string | null = session?.user?.userId || null;
    setUserId(id);

    const checkFormValidity = () => {
      if (description && date && county && subCounty && village && skill && isCheckboxChecked) {
        setIsFormValid(true);
      } else {
        setIsFormValid(false);
      }
    };

    checkFormValidity();
  }, [description, date, county, subCounty, village, skill, session, isCheckboxChecked]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedPlan) {
      alert('Please select a plan before submitting.');
      return;
    }

    if (urls) {
      if (!isFormValid) {
        toast.error('Please fill in all required fields and upload an image.');
        return;
      }

      const formData = {
        category: serviceProviders.FUNDI,
        description,
        date,
        uploads: uploads,
        amount: selectedPlan.price,
        packageType: selectedPlan.title,
        managed: managed?.value || '',
        county: county?.value || '',
        subCounty: subCounty?.value || '',
        village,
        email,
        phone,
        customerId,
        customerName,
        customerZohoId: customerZohoId,
        skill: skill?.value || '',
      };

      const formBody = {
        startDate: date,
        takerId: userId,
        duration: { d: 1 },
        metadata: {
          ...formData,
          description: description,
          paymentStatus: 'unpaid',
        },
      };

      try {
        setLoading(true);

        const response = await axios.post(
          `${BASE_URL}/transactions`,
          formBody,
          {
            headers: {
              Authorization: `${process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN}`,
            },
          }
        );

        if (response.data) {
          toast.success('Your job request has been created!');
          router.push(
            `${routes.customers.details(DUMMY_ID)}?id=${response.data.id}`
          );
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        toast.error(
          'There was an error submitting the form. Please try again.'
        );
      } finally {
        setLoading(false);
        clearUrls();
      }
    }
  };

  const today = new Date();
  const nextDay = new Date(today);
  nextDay.setDate(today.getDate() + 1);
  const minDate = nextDay.toISOString().split('T')[0];

  return (
    <FormProvider {...methods}>
      <div className="@container">
        <h1 className="text-2xl font-bold text-center md:text-left">Fundi</h1>
        <div className="w-full rounded-lg bg-white p-4 shadow-md">
          <div>
            <Pricing onPlanSelect={handlePlanSelect} />
          </div>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 gap-4">
              <div className="grid grid-cols-1 gap-4 p-2 sm:grid-cols-2 lg:grid-cols-4 mt-6">
                {/* Skill Selection */}
                <div className="form-group">
                  <Select
                    label={
                      <span>
                        Skill <span className="text-red-500">*</span>
                      </span>
                    }
                    options={Skill}
                    value={skill}
                    onChange={(selected) => setSkill(selected as Option)}
                  />
                </div>
                {/* County Selection */}
                <div className="form-group">
                  <Select
                    label={
                      <span>
                        County <span className="text-red-500">*</span>
                      </span>
                    }
                    options={theCounty}
                    value={county}
                    onChange={(selected) => {
                      const selectedOption = selected as Option;
                      setCounty(selectedOption);
                      setSelectedCounty(selectedOption.label as keyof typeof counties);
                      setSubCounty(null);
                    }}
                  />
                </div>
                {/* Sub-County Selection */}
                <div className="form-group">
                  <Select
                    label={
                      <span>
                        Sub-County <span className="text-red-500">*</span>
                      </span>
                    }
                    options={subCountyOptions}
                    value={subCounty}
                    onChange={(selected) => setSubCounty(selected as Option)}
                    disabled={!selectedCounty}
                  />
                </div>
                {/* Village Input */}
                <div className="form-group">
                  <Input
                    id="village"
                    type="text"
                    label={
                      <span>
                        Estate/Village <span className="text-red-500">*</span>
                      </span>
                    }
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                  />
                </div>
                {/* Date Input */}
                <div className="form-group">
                  <Input
                    type="date"
                    id="date"
                    label={
                      <span>
                        Date <span className="text-red-500">*</span>
                      </span>
                    }
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    min={minDate}
                  />
                </div>
                {/* Description */}
                <div className="form-group col-span-full sm:col-span-full">
                  <Textarea
                    id="description"
                    label={
                      <span>
                        Description <span className="text-red-500">*</span>
                      </span>
                    }
                    clearable
                    placeholder="Add description"
                    value={description}
                    onClear={() => setDescription('')}
                    onChange={(e) => setDescription(e.target.value)}
                    // className="h-16"
                  />
                </div>
                
                {/* Attachments */}
                <div className="col-span-full sm:col-span-full">
                  <CustomerAttachments onUploadsUpdate={handleUploadsUpdate} />
                </div>
                {/* Agreement Checkbox */}
                <div className="form-group col-span-1 flex items-center sm:col-span-2">
                  <Checkbox
                    label={
                      <span>
                        I agree to{' '}
                        <a
                          href="https://jagedo.s3.us-east-1.amazonaws.com/legal/JaGedo%20Fundi%20Agreement.pdf"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline ml-1"
                        >
                          Fundi Agreement <span className="text-red-500">*</span>
                        </a>
                      </span>
                    }
                    checked={isCheckboxChecked}
                    onChange={(e) => setIsCheckboxChecked(e.target.checked)}
                  />
                </div>
              </div>
            </div>
            {/* Submit Button */}
            <div className="form-group">
              <Button
                color="primary"
                type="submit"
                className="w-full py-2"
                disabled={!isFormValid || loading}
              >
                {loading ? <Loader /> : 'Submit'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </FormProvider>
  );
}  

export default GenerateInvoiceFundi;
