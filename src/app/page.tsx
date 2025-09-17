"use client";

import { Modal } from "@/components/Modal";
import { PhotoItem } from "@/components/PhotoItem";
import { photoList } from "@/data/photoList"
import { useState } from "react";

const Page = () => {
  const [showModal, setShowModal] = useState(false);
  const [imgOfModal, setImgOfModal] = useState('');
  
  const closeModal = () => {
    setShowModal(false)
  } 
  const openModal = (id: number) => {
    const photo = photoList.find(item => item.id === id)
    if(photo) {
      setImgOfModal(photo.url)
      setShowModal(true)
    }
  }
  return (
    <div className="mx-2 bg-black/91 w-screen h-screen">
      <h1 className="bg text-center text-3xl text-white  font-bold my-10">Fotos intergaláticas</h1>

      <section className="container max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {photoList.map(item => (
            <PhotoItem 
            key={item.id}
            photo={item}
            onClick={() => openModal(item.id)}
            />
        ))}

      </section>
      {showModal && 
        <Modal image={imgOfModal} closeModal={closeModal} />
      }
    
    </div>
  )
}

export default Page;