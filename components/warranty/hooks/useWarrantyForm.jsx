import { sendWarrantyEmailResend } from "@/utils/api-calls/calls";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

/**
 * useWarrantyForm hook.
 * Manages state, validation, and submission logic for the WarrantyForm.
 *
 * @returns {Object} Form values, validation states, handlers, and utility functions.
 */
const useWarrantyForm = () => {
    // ====================== STATES ======================
    const [firstName, setFirstName] = useState("");
    const [isFirstNameValid, setIsFirstNameValid] = useState(false);

    const [lastName, setLastName] = useState("");
    const [isLastNameValid, setIsLastNameValid] = useState(false);

    const [phoneNo, setPhone] = useState("");
    const [isPhoneNoValid, setIsPhoneNoValid] = useState(false);

    const [street, setStreet] = useState("");
    const [isStreetValid, setIsStreetValid] = useState(false);

    const [address, setAddress] = useState("");
    const [isAddressValid, setIsAddressValid] = useState(false);

    const [city, setCity] = useState("");
    const [isCityValid, setIsCityValid] = useState(false);

    const [stateVal, setStateVal] = useState("");
    const [isStateValid, setIsStateValid] = useState(false);

    const [zip, setZip] = useState("");
    const [isZipValid, setIsZipValid] = useState(false);

    const [boatSize, setBoatSize] = useState("");
    const [isBoatSizeValid, setIsBoatSizeValid] = useState(false);

    const [hullId, setHullId] = useState("");
    const [isHullIdValid, setIsHullIdValid] = useState(false);

    const [engine1Serial, setEngine1Serial] = useState("");
    const [isEngine1SerialValid, setIsEngine1SerialValid] = useState(false);

    const [engine2Serial, setEngine2Serial] = useState("");
    const [isEngine2SerialValid, setIsEngine2SerialValid] = useState(false);

    const [purchaseDate, setPurchaseDate] = useState("");
    const [isPurchaseDateValid, setIsPurchaseDateValid] = useState(false);

    const [formValid, setFormValid] = useState(false);
    const [loading, setLoading] = useState(false);

    // ====================== HANDLERS ======================
    const handleFirstName = (e) => {
        const v = e.target.value;
        setFirstName(v);
        setIsFirstNameValid(v.trim().length > 0);
    };

    const handleLastName = (e) => {
        const v = e.target.value;
        setLastName(v);
        setIsLastNameValid(v.trim().length > 0);
    };

    const handlePhoneNo = (e) => {
        const v = e.target.value;
        setPhone(v);
        setIsPhoneNoValid(v.trim().length > 0);
    };

    const handleStreet = (e) => {
        const v = e.target.value;
        setStreet(v);
        setIsStreetValid(v.trim().length > 0);
    };

    const handleAddress = (e) => {
        const v = e.target.value;
        setAddress(v);
        setIsAddressValid(v.trim().length > 0);
    };

    const handleCity = (e) => {
        const v = e.target.value;
        setCity(v);
        setIsCityValid(v.trim().length > 0);
    };

    const handleState = (e) => {
        const v = e.target.value;
        setStateVal(v);
        setIsStateValid(v.trim().length > 0);
    };

    const handleZip = (e) => {
        const v = e.target.value;
        setZip(v);
        setIsZipValid(v.trim().length > 0);
    };

    const handleBoatSize = (e) => {
        const v = e.target.value;
        setBoatSize(v);
        setIsBoatSizeValid(v.trim().length > 0);
    };

    const handleHullId = (e) => {
        const v = e.target.value;
        setHullId(v);
        setIsHullIdValid(v.trim().length > 0);
    };

    const handleEngine1Serial = (e) => {
        const v = e.target.value;
        setEngine1Serial(v);
        setIsEngine1SerialValid(v.trim().length > 0);
    };

    const handleEngine2Serial = (e) => {
        const v = e.target.value;
        setEngine2Serial(v);
        setIsEngine2SerialValid(v.trim().length > 0);
    };

    const handlePurchaseDate = (e) => {
        const v = e.target.value;
        setPurchaseDate(v);
        setIsPurchaseDateValid(v.trim().length > 0);
    };

    // ====================== EFFECTS / UTILS ======================
    useEffect(() => {
        setFormValid(
            isFirstNameValid &&
            isLastNameValid &&
            isPhoneNoValid &&
            isStreetValid &&
            isAddressValid &&
            isCityValid &&
            isStateValid &&
            isZipValid &&
            isBoatSizeValid &&
            isHullIdValid &&
            isEngine1SerialValid &&
            isEngine2SerialValid &&
            isPurchaseDateValid
        );
    }, [
        isFirstNameValid,
        isLastNameValid,
        isPhoneNoValid,
        isStreetValid,
        isAddressValid,
        isCityValid,
        isStateValid,
        isZipValid,
        isBoatSizeValid,
        isHullIdValid,
        isEngine1SerialValid,
        isEngine2SerialValid,
        isPurchaseDateValid,
    ]);

    const clearForm = () => {
        setFirstName(""); setIsFirstNameValid(false);
        setLastName(""); setIsLastNameValid(false);
        setPhone(""); setIsPhoneNoValid(false);
        setStreet(""); setIsStreetValid(false);
        setAddress(""); setIsAddressValid(false);
        setCity(""); setIsCityValid(false);
        setStateVal(""); setIsStateValid(false);
        setZip(""); setIsZipValid(false);
        setBoatSize(""); setIsBoatSizeValid(false);
        setHullId(""); setIsHullIdValid(false);
        setEngine1Serial(""); setIsEngine1SerialValid(false);
        setEngine2Serial(""); setIsEngine2SerialValid(false);
        setPurchaseDate(""); setIsPurchaseDateValid(false);
        setFormValid(false);
    };

    const handleForm = async () => {

        const dataToSend = {
            firstName, lastName, phoneNo, street, address, city, stateVal, zip,
            boatSize, hullId, engine1Serial, engine2Serial, purchaseDate
        };

        setLoading(true);
        const res = await sendWarrantyEmailResend({
            ...dataToSend,
        });
        if (!res.error) {
            toast.success("E-Mail sent successfully");
            clearForm()

        } else {
            toast.error("Something went wrong, Kindly contact via phone");
        }
        setLoading(false);
    };

    return {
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
        clearForm, setLoading,

        // form handler fn
        handleForm
    };
};

export default useWarrantyForm;
