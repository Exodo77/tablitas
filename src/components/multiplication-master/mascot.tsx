"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Mascot() {
  const mascotImage = PlaceHolderImages.find((img) => img.id === "mascot");

  if (!mascotImage) return null;

  return (
    <div className="relative w-24 h-24 sm:w-32 sm:h-32">
      <Image
        src={mascotImage.imageUrl}
        alt={mascotImage.description}
        width={200}
        height={200}
        data-ai-hint={mascotImage.imageHint}
        className="transform -scale-x-100"
      />
    </div>
  );
}
