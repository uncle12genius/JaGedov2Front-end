'use client';

import { useState, useEffect } from 'react';
import { PinCode, Button } from 'rizzui';
import { Form } from '@/components/ui/form';
import { SubmitHandler } from 'react-hook-form';
import { useRouter, useSearchParams } from 'next/navigation';
import axios from 'axios';
import { routes } from '@/config/routes';
import toast from 'react-hot-toast';
import { SHOP_APP_URL } from '@/lib/axios';

type FormValues = {
  otp: string;
};

export default function OtpForm() {
  const postData: any = JSON.parse(sessionStorage.getItem('postData') || '{}');
  const userRole = postData.metadata.role;

  const searchParams = useSearchParams();
  const fetchedPhone = searchParams.get('phone');
  const fetchedEmail = searchParams.get('email');

  const fetchedOtp = searchParams.get('otp');
  const fetchedFirstname = searchParams.get('firstname');
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState<string | null>(null);
  const [otpStatus, setOtpStatus] = useState<
    'default' | 'correct' | 'incorrect'
  >('default');
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    if (fetchedPhone && !otpSent) {
      setPhoneNumber(fetchedPhone);
      sendOtp();
    }
  }, [fetchedPhone]); // Ensure otpSent state is considered

  const sendOtp = () => {
    if (!otpSent) {
      // Add this check
      if (fetchedOtp === 'sms') {
        sendOtpSms();
      } else if (fetchedOtp === 'email') {
        sendEmailOtp();
      }
    }
  };

  const sendEmailOtp = async () => {
    const otp = generateOtp(); // Generate the OTP
    setGeneratedOtp(otp);

    const emailBody = {
      html: `<html>
        <head>
          <style>
            body {
              font-family: Arial, sans-serif;
              color: #333333;
              margin: 0;
              padding: 20px;
              background-color: #f4f4f4;
            }
            .email-container {
              max-width: 600px;
              margin: 0 auto;
              background-color: #ffffff;
              padding: 20px;
              border-radius: 8px;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
            .content {
              font-size: 16px;
              line-height: 1.5;
            }
            .otp-code {
              font-weight: bold;
              font-size: 18px;
              color: #007BFF;
            }
            .footer {
              margin-top: 30px;
              font-size: 12px;
              color: #777777;
            }
          </style>
        </head>
        <body>
          <div class="email-container">
            <div class="content">
              <p>Dear ${fetchedFirstname},</p>
              <p>Please use the following One-Time Password ${otp} to verify your account. This code is valid for 2 minutes:</p>
              <p class="otp-code">${otp}</p>
              <p>Please do not share this code with anyone.</p>
              <p>If you did not request this code, please ignore this email and contact our support team immediately.</p>
            </div>
            <div class="footer">
              &copy; 2024 JaGedo. All rights reserved.
            </div>
          </div>
        </body>
      </html>`,
      text: `Dear ${fetchedFirstname},\n\nPlease use the following One-Time Password ${otp} to verify your account. This code is valid for 2 minutes:\n\nOTP Code: ${otp}\n\nPlease do not share this code with anyone.\n\nIf you did not request this code, please ignore this email and contact our support team immediately.`,
      from: `"JaGedo" <noreply@jagedo.co.ke>`,
      to: fetchedEmail,
      subject: 'Your Jagedo OTP Code',
      replyTo: 'alerts@jagedo.co.ke',
    };

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/emails/send`,
        emailBody,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );

      if (res.data.success) {
        setOtpSent(true);
        toast.success('Email sent successfully.');
      } else {
        toast.error('Failed to send OTP via email. Please try again.');
      }
    } catch (error) {
      console.error('Error sending email OTP:', error);
      toast.error(
        'An error occurred while sending OTP via email. Please try again.'
      );
    }
  };

  const generateOtp = (): string => {
    return Math.floor(1000 + Math.random() * 9000).toString();
  };

  const sendOtpSms = async () => {
    const otp = generateOtp();
    setGeneratedOtp(otp);

    const smsMessage = `Your verification code is ${otp}.`;

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_DOMAIN}/sendSms`,
        {
          phoneNumber: fetchedPhone,
          message: smsMessage,
        }
      );

      if (res.data.success) {
        setOtpSent(true);
      } else {
        toast.error('Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error('Error sending SMS:', error);
      toast.error('An error occurred while sending OTP. Please try again.');
    }
  };

  const createShopAppUser = async () => {
    try {
      const response = await axios.post(
        'https://uatapimsz.jagedo.co.ke/jagedoShopCreateCustomer',
        {
          status: '1',
          email: postData.email,
          password: postData.password,
          full_name: postData.firstname + ' ' + postData.lastname,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );

      const res = response.data;
      if (res.success) {
        return res;
      } else {
        return res;
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('An error occurred while creating the shop app user.');
    }
  };

  const createUser = async () => {
    await createShopAppUser();

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/users`,
        postData,
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );
      
      if (response.status >= 200 && response.status < 300) {
        const userDetails = response.data;

        const userPhone = userDetails.metadata.phone || fetchedPhone;

        const zohoResponse = await createZohoUser(userDetails);
        if (zohoResponse.success) {
          await patchUserWithZohoId(
            userDetails.id,
            zohoResponse.data.contact.contact_id,
            userPhone
          );
          
          // await sendWelcomeSms(userPhone);
          router.push(`${routes.signIn}`);
        } else {
          sessionStorage.clear(); 
          toast.error('Failed to create Zoho user.');
        }
      } else {
        // sessionStorage.clear();
        if (response.status >= 400 && response.status < 500) {
          const errorMessage =
            response.data.message || 'Failed to create user.';
          toast.error(`Failed to create user: ${errorMessage}`);
        } else {
          // sessionStorage.clear();
          toast.error('Failed to else create user.');
        }
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('An error occurred while creating the user.');
    }
  };

  const createZohoUser = async (userDetails: any) => {
    const contactType = userRole === 'fundi' ? 'vendor' : 'customer';
    const customerSubType = userRole === 'fundi' ? 'business' : 'individual';

    const zohoPayload = {
      contact_name: `${userDetails.firstname} ${userDetails.lastname}`,
      company_name: `${userDetails.firstname} ${userDetails.lastname}`,
      contact_type: contactType,
      customer_sub_type: customerSubType,
      city: userDetails.metadata.county,
      state: userDetails.metadata.subCounty,
      country: 'Kenya',
      phone: userDetails.phone || fetchedPhone,
      first_name: userDetails.firstname,
      last_name: userDetails.lastname,
      email: userDetails.email,
    };

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_DOMAIN}/createZohoUser`,
        zohoPayload
      );

      if (response.data.success) {
        return response.data;
      } else {
        toast.error('Failed to create Zoho user.');
        return { success: false };
      }
    } catch (error) {
      console.error('Error creating Zoho user:', error);
      toast.error('An error occurred while creating Zoho user.');
      return { success: false };
    }
  };

  const patchUserWithZohoId = async (
    userId: string,
    zohoId: string,
    userPhone: any
  ) => {
    try {
      await axios.patch(
        `${process.env.NEXT_PUBLIC_BASE_URL}/users/${userId}`,
        {
          metadata: { zohoid: zohoId },
        },
        {
          headers: {
            Authorization: process.env.NEXT_PUBLIC_SECRET_AUTH_TOKEN,
          },
        }
      );
    } catch (error) {
      console.error('Error patching user with Zoho ID:', error);
      toast.error('An error occurred while updating user with Zoho ID.');
    }
  };

  const validateOtp = async (enteredotp: string) => {
    setLoading(true);

    if (enteredotp === generatedOtp) {
      setOtpStatus('correct');
      await createUser();
      toast.success('Verification Successful!');
      setLoading(false);
    } else {
      setOtpStatus('incorrect');
      setLoading(false);

      toast.error('Incorrect OTP. Please try again.');
    }
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    await validateOtp(data.otp);    
  };

  // const onSubmit1 = async (data: any) => {
  //   const res = await createShopAppUser();
  //   console.log('res', res);
  //   await validateOtp(data.otp);    
  // };

  // const handleOtpChange = (value: string) => {
  //   if (value.length === 4) {
  //     validateOtp(value);
  //   }
  // };

  return (
    <Form<FormValues> onSubmit={onSubmit}>
      {({ setValue }) => (
        <div className="space-y-5 lg:space-y-8">
          <PinCode
            variant="outline"
            setValue={(value) => {
              setValue('otp', String(value));
              // handleOtpChange(String(value));
            }}
            className={`pb-2 ${otpStatus === 'correct' ? 'border-green-500' : otpStatus === 'incorrect' ? 'border-red-500' : ''}`}
            size="lg"
          />

          <Button
            className="w-full text-base font-medium"
            type="button"
            size="xl"
            variant="outline"
            rounded="lg"
            onClick={() => {
              setOtpSent(false); // Reset otpSent state
              sendOtp();
            }}
          >
            Resend OTP
          </Button>

          <Button
            className="w-full text-base font-medium"
            type="submit"
            size="xl"
            rounded="lg"
            isLoading={loading}
          >
            Verify OTP
          </Button>
        </div>
      )}
    </Form>
  );
}
