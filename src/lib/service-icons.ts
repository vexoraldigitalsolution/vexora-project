import type { ComponentType } from "react";
import {
  Cloud,
  Code2,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import type { Service } from "@/types";

export const serviceIconMap: Record<
  Service["icon"],
  ComponentType<{ className?: string }>
> = {
  code: Code2,
  palette: Palette,
  smartphone: Smartphone,
  "shopping-bag": ShoppingBag,
  cloud: Cloud,
  sparkles: Sparkles,
};
