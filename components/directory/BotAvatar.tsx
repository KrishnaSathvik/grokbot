import { Avatar } from "@/components/avatar/Avatar";
import { officialAppearance } from "@/lib/avatar";

/** A Marketplace Bot's avatar, drawn from its official shape and colour names. */
export function BotAvatar({ shape, color, size = 56, className = "" }: { shape: string; color: string; size?: number; className?: string }) {
  return <Avatar appearance={officialAppearance(shape, color)} size={size} tight className={className} />;
}
