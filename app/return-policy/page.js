import PolicyPage, { policyMeta } from "@/components/policy/PolicyPage";

export const metadata = policyMeta("return-policy");

export default function Page() {
  return <PolicyPage slug="return-policy" />;
}
