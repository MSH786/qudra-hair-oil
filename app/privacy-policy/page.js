import PolicyPage, { policyMeta } from "@/components/policy/PolicyPage";

export const metadata = policyMeta("privacy-policy");

export default function Page() {
  return <PolicyPage slug="privacy-policy" />;
}
