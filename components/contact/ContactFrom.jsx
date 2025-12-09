"use client";

import React, { useEffect } from "react";

import { MdEmail } from "react-icons/md";
import { BiSolidMessageRounded } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import { toast } from "react-toastify";
import { useState } from "react";
import {
  sendContactEmail,
  sendContactEmailResend,
} from "@/utils/api-calls/calls";

/**
 * ContactFrom component.
 * A contact form with validation for name, email, subject, and message.
 * Sends email using the `sendContactEmailResend` utility.
 */
export default function ContactFrom() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isNameValid, setIsNameValid] = useState(false);
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [isSubjectValid, setIsSubjectValid] = useState(false);
  const [isMessageValid, setIsMessageValid] = useState(false);
  const [formValid, setFormValid] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
      if (!formValid) return;
      setFormValid(false);
    } else {
      if (formValid) return;
      setFormValid(true);
    }
  }, [isNameValid, isMessageValid, isSubjectValid, isEmailValid]);

  const handleName = (e) => {
    const value = e.target.value;
    setName(value);
    const validPattern = new RegExp(/[a-zA-Z]{2,}/);
    validPattern.test(value) ? setIsNameValid(true) : setIsNameValid(false);
  };
  const handleEmail = (e) => {
    const value = e.target.value;
    setEmail(value);
    const validPattern = new RegExp(
      /[a-z0-9A-Z]{2,}\@[a-zA-Z]{2,}\.[a-zA-Z]{2,}/
    );
    validPattern.test(value) ? setIsEmailValid(true) : setIsEmailValid(false);
  };
  const handleSubject = (e) => {
    const value = e.target.value;
    setSubject(value);
    const validPattern = new RegExp(/[a-zA-z]{2,}/);
    validPattern.test(value)
      ? setIsSubjectValid(true)
      : setIsSubjectValid(false);
  };
  const handleMessage = (e) => {
    const value = e.target.value;
    setMessage(value);
    const validPattern = new RegExp(/[a-zA-Z]{2,}/);
    validPattern.test(value)
      ? setIsMessageValid(true)
      : setIsMessageValid(false);
  };

  const handleForm = async () => {

    const dataToSend = {
      name: name,
      userEmail: email,
      subject: subject,
      message: message,
    };
    setLoading(true);
    setFormValid(false);
    const res = await sendContactEmailResend({
      ...dataToSend,
    });

    if (!res.error) {
      toast.success("E-Mail sent successfully");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setIsNameValid(false);
      setIsEmailValid(false);
      setIsSubjectValid(false);
      setIsMessageValid(false);
    } else {
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setIsNameValid(false);
      setIsEmailValid(false);
      setIsSubjectValid(false);
      setIsMessageValid(false);
      toast.error("Something went wrong, Kindly contact via phone");
    }
    setLoading(false);
  };

  return (
    <>
      <section className="grow flex z-10 bg-white dark:bg-inherit lg:shadow-md lg:rounded-[20px] -translate-y-32 flex-col  w-full py-12  md:px-[3em] gap-6 md:gap-12">
        <p className="text-[18px]  text-primary dark:text-white font-medium">CONTACT US</p>
        <h2 className="text-[45px] dark:text-textPrimary text-[#1c1c1c] font-medium">
          Send Us Message
        </h2>
        <div className=" flex flex-col  lg:flex-row   w-full gap-8">
          <div className="flex group relative gap-2 w-full px-2 border-b-2 h-[60px]  justify-center items-center">
            <input
              disabled={loading}
              placeholder="Name"
              value={name}
              className="  h-full w-full  bg-transparent focus:outline-none"
              onChange={handleName}
            />
            <FaUser
              className="duration-300"
              size={22}
              color={isNameValid ? "green" : "red"}
            />
            <div
              className={`absolute left-0 -bottom-[2px] w-0 group-hover:w-full duration-500 border-b-2 border-textPrimary `}
            ></div>
          </div>
          <div className="flex group relative h-[60px] w-full px-2 border-b-2  gap-2  justify-center items-center ">
            <input
              disabled={loading}
              placeholder={"Email"}
              value={email}
              className=" h-full w-full  bg-transparent focus:outline-none"
              onChange={handleEmail}
            />
            <MdEmail
              className="duration-300"
              size={30}
              color={isEmailValid ? "green" : "red"}
            />
            <div className="absolute left-0 -bottom-[2px] w-0 group-hover:w-full duration-500 border-b-2 border-textPrimary"></div>
          </div>
        </div>
        <div className="w-full  group relative flex gap-2 justify-center items-center">
          <div className="flex gap-2 px-2 border-b-2 w-full">
            <input
              disabled={loading}
              placeholder="Subject"
              value={subject}
              className="w-full h-[60px]  bg-transparent focus:outline-none"
              onChange={handleSubject}
            />
            <BiSolidMessageRounded
              className="duration-300"
              size={30}
              color={isSubjectValid ? "green" : "red"}
            />
          </div>

          <div className="absolute left-0 bottom-0 w-0 group-hover:w-full duration-500 border-b-2 border-textPrimary"></div>
        </div>
        <div className="w-full group relative flex justify-center items-center gap-2">
          <div className="flex gap-2 px-2 border-b-2 w-full">
            <textarea
              disabled={loading}
              placeholder="Message"
              value={message}
              className="w-full h-[180px]  bg-transparent focus:outline-none"
              onChange={handleMessage}
            />
            <BiSolidMessageRounded
              className="duration-300 absolute right-1 top-0"
              size={30}
              color={isMessageValid ? "green" : "red"}
            />
          </div>

          <div className="absolute left-0 bottom-0 w-0 group-hover:w-full duration-500 border-b-2 border-textPrimary"></div>
        </div>
        <div className="w-full relative">
          <button
            onClick={handleForm}
            disabled={loading}
            className="bg-primary dark:bg-primaryDark py-4 px-2 text-white w-full rounded-[10px] hover:bg-secondary duration-300"
          >
            {loading ? "Sending" : "Send"}
          </button>
          <div
            className={`absolute ${formValid ? "w-0" : "w-full"
              } left-0 h-full duration-300 rounded-[10px] bg-black/40 top-0`}
          ></div>
        </div>
        {/* {loading && (
          <div className="absolute w-[80%] h-[80%] m-auto inset-0  bg-black/10 z-50 rounded-[20px]"></div>
        )} */}
      </section>
    </>
  );
}
