import { forwardRef } from "react";
import * as RadixDropdownMenu from "@radix-ui/react-dropdown-menu";

export const DropdownMenu = RadixDropdownMenu.Root;
export const DropdownMenuTrigger = RadixDropdownMenu.Trigger;

export const DropdownMenuContent = forwardRef(function DropdownMenuContent(
  { children, ...props },
  ref,
) {
  return (
    <RadixDropdownMenu.Portal>
      <RadixDropdownMenu.Content ref={ref} {...props}>
        {children}
      </RadixDropdownMenu.Content>
    </RadixDropdownMenu.Portal>
  );
});

export const DropdownMenuItem = forwardRef(function DropdownMenuItem(
  { children, ...props },
  ref,
) {
  return (
    <RadixDropdownMenu.Item ref={ref} {...props}>
      {children}
    </RadixDropdownMenu.Item>
  );
});
