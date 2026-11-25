import { Button as BaseButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

// iOS 스타일: 알약 모양 + 누를 때 살짝 줄어드는 효과
export default function Button({ className, ...props }) {
  return (
    <BaseButton
      className={cn(
        "h-11 rounded-full bg-brand-600 px-6 text-[15px] font-semibold text-brand-on shadow-sm transition-all duration-150 hover:bg-brand-700 active:scale-[0.97] active:opacity-80",
        className,
      )}
      {...props}
    />
  );
}
