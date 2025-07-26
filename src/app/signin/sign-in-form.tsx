'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { signIn } from 'next-auth/react';
import { SubmitHandler } from 'react-hook-form';
import { PiArrowRightBold } from 'react-icons/pi';
import { AiOutlineLoading3Quarters } from 'react-icons/ai'; // Spinner icon
import { Checkbox, Password, Button, Input, Text } from 'rizzui';
import { Form } from '@/components/ui/form';
import { routes } from '@/config/routes';
import { loginSchema, LoginSchema } from '@/utils/validators/login.schema';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import axios from 'axios';

const initialValues: LoginSchema = {
  username: '',
  password: '',
  rememberMe: true,
};

export default function SignInForm() {
  const [loading, setLoading] = useState(false);
  const [reset, setReset] = useState({});
  const router = useRouter();

  useEffect(() => {
    sessionStorage.clear();
  }, []);

  const shopAppSignIn = async () => {
    const res = await axios.post("https://uatshop.jagedo.co.ke/customer/login", {
      email: initialValues.username,
      password: initialValues.password,
    });
    const response = await res.data;
    console.log(response);
    console.log(res.data);
  }

  const onSubmit: SubmitHandler<LoginSchema> = async (data) => {
    setLoading(true);
    try {
      const result = await signIn('credentials', {
        ...data,
        redirect: false, // Keep it false to handle manually
      });

      if (result?.error) {
        throw new Error(result.error);
      }

      toast.success('Sign in successful!');

      window.location.href = '/'; // Redirect after success
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'An unexpected error occurred.'
      );
    } finally {
      setLoading(false); // Reset loading state
    }
  };

  const onSubmit1 = async (data: any) => {
    await shopAppSignIn();
  };


  return (
    <>
      <Form<LoginSchema>
        validationSchema={loginSchema}
        resetValues={reset}
        onSubmit={onSubmit}
        useFormProps={{}}
      >
        {({ register, formState: { errors } }) => (
          <div className="space-y-5">
            <Input
              type="email"
              size="lg"
              label={
                <span>
                  Email <span style={{ color: 'red' }}>*</span>
                </span>
              }
              placeholder="Enter your email"
              className="[&>label>span]:font-medium"
              inputClassName="text-sm"
              {...register('username')}
              error={errors.username?.message}
            />
            <Password
              label={
                <span>
                  Password <span style={{ color: 'red' }}>*</span>
                </span>
              }
              placeholder="Enter your password"
              size="lg"
              className="[&>label>span]:font-medium"
              inputClassName="text-sm"
              {...register('password')}
              error={errors.password?.message}
            />
            <div className="flex items-center justify-between pb-2">
              <Checkbox
                {...register('rememberMe')}
                label="Remember Me"
                className="[&>label>span]:font-medium"
              />
              <Link
                href={routes.auth.forgotPassword4}
                className="h-auto p-0 text-sm font-semibold text-blue underline transition-colors hover:text-gray-900 hover:no-underline"
              >
                Forget Password?
              </Link>
            </div>
            <Button
              className="w-full"
              type="submit"
              size="lg"
              disabled={loading}
            >
              <span>Log in</span>{' '}
              {loading ? (
                <AiOutlineLoading3Quarters className="ms-2 mt-0.5 h-5 w-5 animate-spin" />
              ) : (
                <PiArrowRightBold className="ms-2 mt-0.5 h-5 w-5" />
              )}
            </Button>
          </div>
        )}
      </Form>
      <Text className="mt-6 text-center leading-loose text-gray-500 lg:mt-8 lg:text-start">
        Don’t have an account?{' '}
        <Link
          href={'/signup'}
          className="font-semibold text-gray-700 transition-colors hover:text-blue"
        >
          Sign Up
        </Link>

      </Text >
    </>
  );
}
