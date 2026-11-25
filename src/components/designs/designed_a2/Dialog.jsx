import {
  Dialog as BaseDialog,
  DialogClose as BaseDialogClose,
  DialogContent as BaseDialogContent,
  DialogDescription as BaseDialogDescription,
  DialogFooter as BaseDialogFooter,
  DialogHeader as BaseDialogHeader,
  DialogTitle as BaseDialogTitle,
  DialogTrigger as BaseDialogTrigger,
} from "@/components/ui/Dialog";
import { cn } from "@/lib/utils";

export const Dialog = BaseDialog;
export const DialogTrigger = BaseDialogTrigger;

export function DialogContent({ className, ...props }) {
  return (
    <BaseDialogContent
      className={cn(
        "p-3 border-6 border-x-brand-500 border-y-brand-400 text-brand-700 bg-brand-100 overflow-hidden",
        className,
      )}
      {...props}
    />
  );
}

export function DialogHeader({ className, ...props }) {
  return (
    <BaseDialogHeader
      className={cn("text-brand-800 font-bold", className)}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }) {
  return (
    <BaseDialogTitle
      className={cn("font-semibold uppercase tracking-wide", className)}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }) {
  return (
    <BaseDialogDescription
      className={cn("text-brand-600", className)}
      {...props}
    />
  );
}

export function DialogFooter({ className, ...props }) {
  return <BaseDialogFooter className={cn("", className)} {...props} />;
}

export function DialogClose({ className, ...props }) {
  return (
    <BaseDialogClose
      className={cn("text-sm font-semibold ", className)}
      {...props}
    />
  );
}
