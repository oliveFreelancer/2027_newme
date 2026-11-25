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
        "p-2 text-brand-700 bg-brand-100",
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
      className={cn("flex flex-col gap-2", className)}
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
      className={cn("p-2 text-brand-600 bg-brand-200", className)}
      {...props}
    />
  );
}

export function CardAction({ className, ...props }) {
  return <BaseCardAction className={cn("flex align-items gap-2", className)}
  {...props} />;
}

export function CardContent({ className, ...props }) {
  return <BaseCardContent className={cn("p-2 text-sm text-brand-700", className)}
  {...props} />;
}

export function CardFooter({ className, ...props }) {
  return (
    <BaseCardFooter
      className={cn("py-2 flex items-center gap-2", className)}
      {...props}
    />
  );
}
