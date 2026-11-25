import {
  Card as BaseCard,
  CardHeader as BaseCardHeader,
  CardTitle as BaseCardTitle,
  CardDescription as BaseCardDescription,
  CardAction as BaseCardAction,
  CardContent as BaseCardContent,
  CardFooter as BaseCardFooter,
} from "@/components/ui/Card";
import { cn } from "@/lib/utils";

// iOS 스타일: 크게 둥근 모서리 + 부드러운 그림자
export function Card({ className, ...props }) {
  return (
    <BaseCard
      className={cn(
        "gap-3 rounded-3xl bg-brand-100 p-5 text-brand-700 shadow-[0_8px_30px_rgb(0_0_0/0.08)] ring-1 ring-black/5",
        className,
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <BaseCardHeader className={cn("flex flex-col gap-1", className)} {...props} />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <BaseCardTitle
      className={cn(
        "text-xl font-semibold tracking-tight text-brand-900",
        className,
      )}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <BaseCardDescription
      className={cn("text-[15px] text-brand-600", className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }) {
  return (
    <BaseCardAction
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}

export function CardContent({ className, ...props }) {
  return (
    <BaseCardContent
      className={cn(
        "rounded-2xl bg-brand-200 px-4 py-3 text-[15px] leading-relaxed text-brand-700",
        className,
      )}
      {...props}
    />
  );
}

export function CardFooter({ className, ...props }) {
  return (
    <BaseCardFooter
      className={cn("flex items-center gap-2 pt-1", className)}
      {...props}
    />
  );
}
