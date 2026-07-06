'use client';

import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { useEffect, useState } from "react";
import { StaticImageData } from "next/image";
import { Dictionary } from "@/lib/dictionary";

import successImage from "../../public/success.gif";
import error from "../../public/error.gif";

import Loading from "../Loading";
import Modal from "../Modal";

interface ContactSectionProps {
  id: string;
  dict: Dictionary["contact"];
}

export default function ContactSection({ id, dict }: ContactSectionProps) {
  const [isLoading, setIsLoading] = useState(false);

  type ModalType = {
    isOpen: boolean;
    message: string;
    image: string | StaticImageData;
  };

  const [modal, setModal] = useState<ModalType>({
    isOpen: false,
    message: "",
    image: "",
  });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    if (modal.isOpen) {
      const timer = setTimeout(() => {
        setModal((prev) => ({ ...prev, isOpen: false }));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [modal.isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("https://formspree.io/f/mqagdqgr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setModal({
          isOpen: true,
          message: dict.form.successMessage,
          image: successImage,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setModal({
          isOpen: true,
          message: dict.form.errorMessage,
          image: error,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section id={id} className="scroll-mt-16 lg:scroll-mt-0 min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 text-center">
          <span className="text-[#0AB3F6]">{dict.titleFirst}</span> {dict.titleSecond}
        </h1>
        <p className="text-gray-500 font-semibold mb-8 text-center">{dict.subtitle}</p>

        <div className="flex flex-col md:flex-row flex-wrap lg:flex-nowrap justify-between gap-12 w-full max-w-6xl">
          
          {/* Form */}
          <form onSubmit={handleSubmit} className="rounded-xl flex flex-col gap-4 w-full order-2 md:order-1">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                required
                type="text"
                name="name"
                placeholder={dict.form.placeholders.name}
                value={formData.name}
                onChange={handleChange}
                className="border-none outline-none p-3 rounded-lg w-full bg-gray-100 focus:ring-2 focus:ring-[#0AB3F6]/50"
              />
              <input
                required
                type="email"
                name="email"
                placeholder={dict.form.placeholders.email}
                value={formData.email}
                onChange={handleChange}
                className="border-none outline-none p-3 rounded-lg w-full bg-gray-100 focus:ring-2 focus:ring-[#0AB3F6]/50"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder={dict.form.placeholders.subject}
              value={formData.subject}
              onChange={handleChange}
              className="border-none outline-none p-3 rounded-lg bg-gray-100 focus:ring-2 focus:ring-[#0AB3F6]/50"
            />

            <textarea
              required
              name="message"
              placeholder={dict.form.placeholders.message}
              value={formData.message}
              onChange={handleChange}
              className="border-none outline-none p-3 rounded-lg resize-none bg-gray-100 focus:ring-2 focus:ring-[#0AB3F6]/50"
              rows={5}
            />

            <button
              type="submit"
              className="w-[200px] bg-[#0AB3F6] border-[2px] border-[#0AB3F6] text-white px-6 py-3 rounded-lg shadow hover:bg-transparent hover:text-black transition-all duration-300 cursor-pointer font-bold"
            >
              {dict.form.button}
            </button>
          </form>

          {/* Info Side */}
          <div className="w-full flex flex-col order-1 md:order-2">
            <p className="text-xl md:text-2xl font-bold mb-6">{dict.info.title}</p>

            <div className="flex items-center mt-5 group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#0AB3F6]/10 rounded-full mr-4 ml-4 group-hover:bg-[#0AB3F6] group-hover:text-white transition-colors duration-300 text-[#0AB3F6]">
                <FaPhoneAlt className="text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold">{dict.info.phone}</h4>
                <p dir="ltr" className="font-medium text-gray-500 text-left">+963 994 650 249</p>
              </div>
            </div>

            <div className="flex items-center mt-5 group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#0AB3F6]/10 rounded-full mr-4 ml-4 group-hover:bg-[#0AB3F6] group-hover:text-white transition-colors duration-300 text-[#0AB3F6]">
                <MdEmail className="text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold">{dict.info.email}</h4>
                <p className="font-medium text-gray-500">info@sweetspotech.com</p>
              </div>
            </div>

            <div className="flex items-center mt-5 group">
              <div className="w-12 h-12 flex items-center justify-center bg-[#0AB3F6]/10 rounded-full mr-4 ml-4 group-hover:bg-[#0AB3F6] group-hover:text-white transition-colors duration-300 text-[#0AB3F6]">
                <FaLocationDot className="text-xl" />
              </div>
              <div>
                <h4 className="text-lg font-semibold">{dict.info.address}</h4>
                <p className="font-medium text-gray-500">{dict.info.city}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isLoading && <Loading />}
      {modal.isOpen && <Modal message={modal.message} imageSrc={modal.image} />}
    </>
  );
}