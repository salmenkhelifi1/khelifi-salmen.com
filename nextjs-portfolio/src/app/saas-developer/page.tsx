import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("saas-developer");

export default function Page() {
  return <ServicePage slug="saas-developer" />;
}
