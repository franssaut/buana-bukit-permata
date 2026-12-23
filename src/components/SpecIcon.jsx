import React from 'react';
import {
  Ruler,
  Maximize2,
  BedDouble,
  Bath,
  ChefHat,
  Layers,
  BrickWall,
  Home,
  DoorOpen,
  LayoutGrid,
  Zap,
  Car,
  Compass,
  ShoppingCart,
  GraduationCap,
  Store,
  Hospital,
  Landmark,
  Building2,
} from 'lucide-react';

const ICON_MAP = {
  ruler: Ruler,
  maximize: Maximize2,
  bed: BedDouble,
  bath: Bath,
  cooking: ChefHat,
  layers: Layers,
  brick: BrickWall,
  home: Home,
  door: DoorOpen,
  grid: LayoutGrid,
  zap: Zap,
  car: Car,
  compass: Compass,
  shopping: ShoppingCart,
  graduation: GraduationCap,
  store: Store,
  hospital: Hospital,
  landmark: Landmark,
  building: Building2,
};

export default function SpecIcon({ name, className = 'w-6 h-6' }) {
  const Icon = ICON_MAP[name] || Building2;
  return <Icon className={className} aria-hidden="true" />;
}
