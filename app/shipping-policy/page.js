import PolicyPage, { policyMeta } from "@/components/policy/PolicyPage";

export const metadata = policyMeta("shipping-policy");

export default function Page() {
  return <PolicyPage slug="shipping-policy" />;
}
