import { Button as BaseButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export default function Button({ className, ...props }) {
  return (
    <BaseButton
      className={cn(
        "px-12 py-1 bg-brand-600 border-6 border-x-brand-500 border-y-brand-400 hover:bg-brand-700 text-brand-on font-bold",
        className,
      )}
      {...props}
    />
  );
}
