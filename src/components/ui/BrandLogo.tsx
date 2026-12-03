import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "header" | "footer";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  size = "header",
  priority = false,
  className,
}: BrandLogoProps) {
  const sizeClass =
    size === "header"
      ? "h-12 sm:h-14 lg:h-[60px] w-auto object-contain"
      : "h-14 sm:h-16 w-auto object-contain";

  return (
    <>
      <Image
        src="/images/vionsys-logo-dark.webp"
        alt="Vionsys Digital"
        width={384}
        height={125}
        priority={priority}
        className={cn(
          "logo-for-dark transition-transform duration-300 group-hover:scale-[1.03]",
          sizeClass,
          className
        )}
      />
      <Image
        src="/images/vionsys-logo.webp"
        alt="Vionsys Digital"
        width={384}
        height={125}
        priority={priority}
        className={cn(
          "logo-for-light transition-transform duration-300 group-hover:scale-[1.03]",
          sizeClass,
          className
        )}
      />
    </>
  );
}
