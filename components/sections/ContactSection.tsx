'use client';

import { SectionProps } from "@/types/sections";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";

import { useEffect, useState } from "react";
import { StaticImageData } from "next/image";

import successImage from "../../public/success.gif";
import error from "../../public/error.gif";

import Loading from "../Loading";
import Modal from "../Modal";
import { useLocale, useTranslations } from "next-intl";

export default function ContactSection({ id }: SectionProps) {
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
          message: "Thank you for reaching out! Our team will contact you shortly.",
          image: successImage,
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setModal({
          isOpen: true,
          message: "Something went wrong, please try again later.",
          image: error,
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

    const t = useTranslations("contactSection");
    const locale = useLocale();

  return (
    <>

      <section
        id={id}
        aria-label="Contact Section"
        itemScope
        itemType="https://schema.org/ContactPage"
        className="scroll-mt-16 lg:scroll-mt-0 min-h-screen flex flex-col items-center justify-center px-6 md:px-20 py-10"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 flex gap-4"
        style={{
          direction: locale === "ar" ? "rtl" : "ltr",
        }}
        >
          <span className={`text-[#0AB3F6] ml-1 `}>
            {locale === "en" ? "Contact" : "تواصلوا"}
          </span>
          {t(`title`)}
        </h2>
        <p className="text-gray-500 font-semibold mb-8">
          {t("text")}
        </p>

        <div className="flex flex-col md:flex-row flex-wrap lg:flex-nowrap justify-between gap-8 w-full max-w-6xl"
          style={{
            direction: locale === "ar" ? "rtl" : "ltr",
          }}
        >

          <form onSubmit={handleSubmit} className="rounded-xl flex flex-col gap-4 w-full">

            <div className="flex flex-col md:flex-row md:gap-4"
            >
              <input
                required
                type="text"
                name="name"
                placeholder={t("contactForm.name")}
                value={formData.name}
                onChange={handleChange}
                className="border-none outline-none p-3 rounded-lg w-full md:min-w-[300px] bg-gray-100"
              />
              <input
                required
                type="email"
                name="email"
                placeholder={t("contactForm.email")}
                value={formData.email}
                onChange={handleChange}
                className="border-none outline-none p-3 rounded-lg mt-3 w-full md:min-w-[300px] md:mt-0 bg-gray-100"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder={t("contactForm.subject")}
              value={formData.subject}
              onChange={handleChange}
              className="border-none outline-none p-3 rounded-lg bg-gray-100"
            />

            <textarea
              required
              name="message"
              placeholder={t("contactForm.message")}
              value={formData.message}
              onChange={handleChange}
              className="border-none outline-none p-3 rounded-lg resize-none bg-gray-100"
              rows={5}
            />

            <button
              type="submit"
              className="w-[200px] bg-[#0AB3F6] border-[2px] border-[#0AB3F6] text-white px-6 py-3 rounded-lg shadow hover:bg-transparent hover:text-black transition-colors duration-300 cursor-pointer"
            >
              {t("contactForm.send")}
            </button>

          </form>

          <div className="w-full flex flex-col">
            <p className="text-xl md:text-2xl font-bold">{t("contactInfo.title")}</p>

            <div className="flex items-center mt-5 gap-5">
              <FaPhoneAlt className="text-3xl text-[#0AB3F6]"/>
              <div>
                <h4 className="text-xl font-semibold">{t("contactInfo.phone")}</h4>
                <p
                  className="font-medium text-gray-500"
                  dir="ltr"
                >
                  +963 994 650 249
                </p>
              </div>
            </div>

            <div className="flex items-center mt-5 gap-5">
              <MdEmail className="text-3xl text-[#0AB3F6]" />
              <div>
                <h4 className="text-xl font-semibold">{t("contactInfo.email")}</h4>
                <p className="font-medium text-gray-500">info@sweetspotech.com</p>
              </div>
            </div>

            <div className="flex items-center mt-5 gap-5">
              <FaLocationDot className="text-3xl text-[#0AB3F6]" />
              <div>
                <h4 className="text-xl font-semibold">{t("contactInfo.address")}</h4>
                <p className="font-medium text-gray-500">{t("contactInfo.city")}</p>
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
