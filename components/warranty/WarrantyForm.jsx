"use client";

import React, { useEffect, useState } from "react";
import { MdPhone, MdLocationOn, MdOutlineLocationCity } from "react-icons/md";
import { BiSolidMessageRounded } from "react-icons/bi";
import { FaUser as UserIcon } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaShip } from "react-icons/fa6";
import { Bs123 } from "react-icons/bs";
import { toast } from "react-toastify";
import CustomInputField from "../ui/CustomInputField";
import useWarrantyForm from "./hooks/useWarrantyForm";

/**
 * WarrantyForm component.
 * A form for users to register their boat warranty.
 * Uses `useWarrantyForm` hook for state management and validation.
 */
export default function WarrantyForm() {

  const {
    // values
    firstName, lastName, phoneNo, street, address, city, stateVal, zip,
    boatSize, hullId, engine1Serial, engine2Serial, purchaseDate,
    formValid, loading,

    // validity
    isFirstNameValid, isLastNameValid, isPhoneNoValid, isStreetValid,
    isAddressValid, isCityValid, isStateValid, isZipValid, isBoatSizeValid,
    isHullIdValid, isEngine1SerialValid, isEngine2SerialValid, isPurchaseDateValid,

    // handlers
    handleFirstName, handleLastName, handlePhoneNo, handleStreet, handleAddress,
    handleCity, handleState, handleZip, handleBoatSize, handleHullId,
    handleEngine1Serial, handleEngine2Serial, handlePurchaseDate,

    // utils
    clearForm, setLoading, handleForm
  } = useWarrantyForm()

  return (
    <section
      id="warranty-form"
      className="grow flex z-10 bg-white dark:bg-inherit lg:shadow-md lg:rounded-[20px] flex-col w-full md:px-[3em] pb-12 gap-6 md:gap-12"
    >
      <p className="text-[18px] text-primary dark:text-white font-medium">
        WARRANTY FORM
      </p>
      {/* <h2 className="text-[45px] dark:text-textPrimary text-[#1c1c1c] font-medium">
        CLAIM
      </h2> */}

      {/* FORM FIELDS */}
      <form className="flex flex-wrap gap-8 justify-center items-center">
        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={firstName}
            onChange={handleFirstName}
            placeholder="First Name"
            icon={<UserIcon size={22} color={isFirstNameValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={lastName}
            onChange={handleLastName}
            placeholder="Last Name"
            icon={<UserIcon size={22} color={isLastNameValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={phoneNo}
            onChange={handlePhoneNo}
            placeholder="Phone Number"
            icon={<MdPhone size={22} color={isPhoneNoValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={street}
            onChange={handleStreet}
            placeholder="Street"
            icon={<MdLocationOn size={22} color={isStreetValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={address}
            onChange={handleAddress}
            placeholder="Address"
            icon={<BiSolidMessageRounded size={22} color={isAddressValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={city}
            onChange={handleCity}
            placeholder="City"
            icon={<MdOutlineLocationCity size={22} color={isCityValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={stateVal}
            onChange={handleState}
            placeholder="State"
            icon={<FaMapMarkerAlt size={22} color={isStateValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={zip}
            onChange={handleZip}
            placeholder="ZIP Code"
            icon={<Bs123 size={22} color={isZipValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={boatSize}
            onChange={handleBoatSize}
            placeholder="Boat Size"
            icon={<FaShip size={22} color={isBoatSizeValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={hullId}
            onChange={handleHullId}
            placeholder="Hull ID"
            icon={<Bs123 size={22} color={isHullIdValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={engine1Serial}
            onChange={handleEngine1Serial}
            placeholder="Engine 1 Serial"
            icon={<Bs123 size={22} color={isEngine1SerialValid ? "green" : "red"} />}
          />
        </div>

        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={engine2Serial}
            onChange={handleEngine2Serial}
            placeholder="Engine 2 Serial"
            icon={<Bs123 size={22} color={isEngine2SerialValid ? "green" : "red"} />}
          />
        </div>
        <div className="w-full max-w-full md:max-w-[500px]">
          <CustomInputField
            value={purchaseDate}
            onChange={handlePurchaseDate}
            type={"date"}
            placeholder="Purchase Date"
          />
        </div>

      </form>




      {/* SUBMIT BUTTON */}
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
    </section>
  );
}
