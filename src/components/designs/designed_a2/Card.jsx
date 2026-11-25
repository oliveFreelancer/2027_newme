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

export function Card({ className, children, ...props }) {
  return (
    <BaseCard
      className={cn(
        "p-3 border-6 border-x-brand-500 border-y-brand-400 text-brand-700 bg-brand-100",
        className,
      )}
      {...props}
    >
      {children}
    </BaseCard>
  );
}

export function CardHeader({ className, ...props }) {
  return (
    <BaseCardHeader
      className={cn("border-b-6 border-brand-300", className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }) {
  return (
    <BaseCardTitle
      className={cn("text-brand-900 font-bold", className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <BaseCardDescription
      className={cn("text-brand-600", className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }) {
  return <BaseCardAction className={className} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <BaseCardContent className={className} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return (
    <BaseCardFooter
      className={cn("border-t-6 border-brand-300", className)}
      {...props}
    />
  );
}
