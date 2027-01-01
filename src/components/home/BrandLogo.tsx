import Image from "next/image";

export function BrandLogo({ compact = false, priority = false }: { compact?: boolean; priority?: boolean }) {
  return <Image src="/logo.svg" alt="Highstand" width={compact ? 98 : 126} height={compact ? 18 : 23} priority={priority} />;
}
