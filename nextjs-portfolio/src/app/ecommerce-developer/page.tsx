import ServicePage, { serviceMetadata } from "@/components/ServicePage";

export const metadata = serviceMetadata("ecommerce-developer");

export default function Page() {
  return <ServicePage slug="ecommerce-developer" />;
}
