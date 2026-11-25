import { forwardRef } from "react";
import * as RadixAccordion from "@radix-ui/react-accordion";

export const Accordion = RadixAccordion.Root;

export const AccordionItem = forwardRef(function AccordionItem(
  { children, ...props },
  ref,
) {
  return (
    <RadixAccordion.Item ref={ref} {...props}>
      {children}
    </RadixAccordion.Item>
  );
});

export const AccordionTrigger = forwardRef(function AccordionTrigger(
  { children, ...props },
  ref,
) {
  return (
    <RadixAccordion.Header>
      <RadixAccordion.Trigger ref={ref} {...props}>
        {children}
      </RadixAccordion.Trigger>
    </RadixAccordion.Header>
  );
});

export const AccordionContent = forwardRef(function AccordionContent(
  { children, ...props },
  ref,
) {
  return (
    <RadixAccordion.Content ref={ref} {...props}>
      {children}
    </RadixAccordion.Content>
  );
});
