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

// iOS 알림창처럼: 가운데 정렬 + 크게 둥근 모서리 + 반투명 블러
export function DialogContent({ className, ...props }) {
  return (
    <BaseDialogContent
      className={cn(
        "gap-3 rounded-[28px] bg-brand-100/90 p-6 text-center text-brand-700 shadow-[0_20px_60px_rgb(0_0_0/0.25)] ring-black/5 backdrop-blur-xl sm:max-w-xs",
        className,
      )}
      {...props}
    />
  );
}

export function DialogHeader({ className, ...props }) {
  return (
    <BaseDialogHeader
      className={cn("items-center gap-1", className)}
      {...props}
    />
  );
}

export function DialogTitle({ className, ...props }) {
  return (
    <BaseDialogTitle
      className={cn(
        "text-[17px] font-semibold leading-snug text-brand-900",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({ className, ...props }) {
  return (
    <BaseDialogDescription
      className={cn("text-[15px] text-brand-600", className)}
      {...props}
    />
  );
}

// 버튼을 반반 나눠서 꽉 차게 (iOS 알림창 버튼 배치)
export function DialogFooter({ className, ...props }) {
  return (
    <BaseDialogFooter
      className={cn(
        "mt-2 flex-row gap-2 bg-transparent *:flex-1 *:px-0 sm:justify-stretch",
        className,
      )}
      {...props}
    />
  );
}

export function DialogClose({ className, ...props }) {
  return (
    <BaseDialogClose
      className={cn("text-[15px] font-semibold", className)}
      {...props}
    />
  );
}
