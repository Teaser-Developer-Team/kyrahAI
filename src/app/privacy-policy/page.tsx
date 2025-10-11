import PolicyPage from '@/components/policy-service/form';
import { privacyPolicy } from '@/features/policy/data';

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      description="We respect your privacy and are committed to protecting your information. Kyrah.ai is built on trust — we will only contact you when you give us permission."
      effectiveDate="Effective September 23, 2025"
      illustrationSrc="/ice-cream.svg"
      illustrationAlt="Privacy Policy Illustration"
      policies={privacyPolicy}
    />
  );
}
