import React, { useRef, useState } from "react";
import { FormState } from "react-hook-form";
import { register } from "swiper/element";
import { useForm } from "react-hook-form";
import ButtonPrimary from "./ButtonPrimary";
import { FaArrowRight, FaCheck } from "react-icons/fa6";
import emailjs from "@emailjs/browser";
import { easeInOut, motion } from "motion/react";
export default function Form() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isLoading, isSubmitting, isSubmitted },
  } = useForm();
  const form = useRef();
  const [success, setSuccess] = useState(false);
  const [errorState, setError] = useState(false);

  if (success) {
    return (
      <div className="mx-auto flex min-h-[400px] w-full max-w-5xl flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 py-16 text-center shadow-sm">
        {/* Check Icon */}
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white">
            <FaCheck className="text-xl" />
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
          Message Sent!
        </h2>

        {/* Description */}
        <p className="mt-4 max-w-md text-gray-600">
          Thank you for reaching out. I have received your message and will get
          back to you as soon as possible.
        </p>

        {/* Back button */}
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-8 flex items-center gap-3 rounded-lg bg-[#34444f] px-6 py-3 font-semibold tracking-wide text-white transition hover:opacity-90"
        >
          Send Another Message
          <FaArrowRight />
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: easeInOut }}
      className="bg-white max-w-7xl mx-auto p-10 rounded-md"
    >
      <form
        ref={form}
        onSubmit={handleSubmit(async (data) => {
          await new Promise((resolve) => setTimeout(resolve, 3000));
          console.log(data);
          emailjs
            .sendForm(
              "service_rkfyiom",
              "template_91mqj8e",
              {
                name: data.name,
                email: data.email,
                servicetype: data.servicetype,
                stacktype: data.stacktype,
                description: data.description,
              },
              {
                publicKey: "vNiwKziG_7c3jIgn6",
              },
            )
            .then(() => {
              setSuccess(true);
              console.log("Email sent successfully!");

              reset();
            })
            .catch((error) => {
              setError(true);
              console.error("Failed to send email:", error);
            });
        })}
        className="flex flex-col gap-3 max-w-5xl mx-auto w-full"
      >
        <div
          className="md:flex md:flex-row flex-col gap-2 w-full justify-center items-center
        "
        >
          <div className="w-full">
            <label
              className="block md:text-2xl text-lg font-bold"
              htmlFor="name"
            >
              Name
            </label>
            <input
              disabled={isSubmitting}
              className="border w-full mt-2 border-gray-200 inline rounded-lg p-4"
              type="text"
              {...register("name", { required: "name is required" })}
              placeholder="name"
            />
          </div>
          <div className="w-full">
            <label
              className="block md:text-2xl text-lg font-bold"
              htmlFor="email"
            >
              Email
            </label>
            <input
              disabled={isSubmitting}
              className="border w-full mt-2 border-gray-200 inline rounded-lg p-4"
              type="text"
              {...register("email", { required: "email is required" })}
              placeholder="email"
            />
          </div>
        </div>
        <div>
          <label
            className="block md:text-2xl text-lg font-bold"
            htmlFor="servicetype"
          >
            Service Type
          </label>

          <select
            disabled={isSubmitting}
            className="border w-full mt-2 border-gray-200 inline rounded-lg p-4"
            {...register("servicetype", { required: "service type required" })}
          >
            <option value="customcoded">Custom Coded Website</option>
            <option value="webapps">Web Application</option>
            <option value="maintenance">Maintenance</option>
            <option value="speed">Speed Optimization</option>
          </select>
        </div>
        <div>
          <label
            className="block md:text-2xl text-lg font-bold"
            htmlFor="stack"
          >
            Stack Type
          </label>
          <select
            disabled={isSubmitting}
            className="border w-full mt-2 border-gray-200 inline rounded-lg p-4"
            {...register("stacktype", { required: "stack type required" })}
          >
            <option value="webflow">webflow</option>
            <option value="Reactjs">React js</option>
            <option value="Maintenance">Next Js</option>
            <option value="javaScript">Vanilla JavaScript</option>
          </select>
        </div>
        <div>
          <label
            className="block md:text-2xl text-lg font-bold"
            htmlFor="stack"
          >
            Description
          </label>
          <textarea
            disabled={isSubmitting}
            {...register("description", {
              required: "description is required",
            })}
            placeholder="describe your project..."
            rows={5}
            className="rounded-lg mt-2 border w-full border-gray-200 p-6"
          />
        </div>
        <div className="flex justify-center items-center">
          <button
            disabled={isSubmitting}
            className="p-3 rounded-lg border hover:bg-white hover:text-secondary duration-700 transform ease-in-out bg-secondary text-white font-semibold  border-gray-200 flex justify-center items-center"
          >
            {isSubmitting ? "submitting" : "submit"}
          </button>
        </div>
      </form>
    </motion.div>
  );
}
