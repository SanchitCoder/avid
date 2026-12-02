"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LeadForm, type DirectContact, type Option } from "@/components/forms/LeadForm";

type Props = { services: Option[]; budgets: Option[]; contact: DirectContact };

function Preselected(props: Props) {
  const service = useSearchParams().get("service") ?? "";
  return <LeadForm key={service} source="contact" {...props} defaultService={props.services.some((s) => s.value === service) ? service : ""} />;
}

/** Preselects the service when arriving from a service page (?service=slug). */
export function ContactForm(props: Props) {
  return (
    <Suspense fallback={<LeadForm source="contact" {...props} />}>
      <Preselected {...props} />
    </Suspense>
  );
}
