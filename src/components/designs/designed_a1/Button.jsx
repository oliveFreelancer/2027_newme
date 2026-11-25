import { Button as BaseButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Button({ className, ...props }) {
  return (
    <BaseButton
      className={cn(
        "px-4 py-2 bg-brand-600 hover:bg-brand-700 text-brand-on font-bold",
        className,
      )}
      {...props}
    />
  );
}
