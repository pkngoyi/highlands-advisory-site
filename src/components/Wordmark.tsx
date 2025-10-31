import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

const Wordmark = ({ className }: Props) => {
  return (
    <span
      role="img"
      aria-label="McCarthy"
      className={cn(
        "font-serif font-bold tracking-tight text-primary select-none",
        "leading-none", // tighter vertical padding
        className
      )}
    >
      McCarthy
    </span>
  );
};

export default Wordmark;
