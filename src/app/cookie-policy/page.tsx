'use client';
import PolicyPage from '@/components/policy-service/form';
import { cookiePolicy } from '@/features/policy/data';
import { useState } from 'react';

export default function CookiePolicyPage() {
  return (
    <>
      <PolicyPage
        title="Cookie Policy"
        description="Kyrah.ai uses cookies to improve your browsing experience and to help us understand how visitors use our site."
        effectiveDate="Effective September 23, 2025"
        illustrationSrc="/cookie.svg"
        illustrationAlt="Cookie Policy Illustration"
        policies={cookiePolicy}
      />
    </>
  );
}
