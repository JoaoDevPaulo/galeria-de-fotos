"use client";

import { Photo } from "@/types";

interface Props {
  photo: Photo;
  onClick: () => void;
}

export const PhotoItem = ({ photo, onClick }: Props) => {
  return (
    <div onClick={onClick} className="cursor-pointer hover:opacity-80">
      <img src={`/assets/${photo.url}`} alt="" className="w-full" />
    </div>
  );
}
