'use client';

import ContractorSteps from '@/app/shared/custom-sign-up/contractor-fields/steps';
// import AuthWrapperFour from '@/app/shared/auth-layout/auth-wrapper-four';
import SignUpStepWrapper from '@/app/shared/custom-sign-up/sign-up-step-wrapper';
import { Title } from 'rizzui';

export default function ContractorSignUpPage() {
  return (
    <>
      <SignUpStepWrapper>
        <Title as="h4" className="mb-3.5 pb-5 font-semibold @2xl:mb-5">
          Contractor
        </Title>
        <ContractorSteps />
      </SignUpStepWrapper>
    </>
  );
}
