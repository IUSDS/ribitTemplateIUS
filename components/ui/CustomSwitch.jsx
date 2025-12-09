import React, { useState } from 'react'

/**
 * CustomSwitch component.
 * A toggle switch component.
 *
 * @param {Object} props - Component props.
 * @param {boolean} props.value - Current state of the switch (true/false).
 * @param {Function} props.onChange - Function to toggle the state.
 */
const CustomSwitch = ({ value, onChange }) => {
  return (
    <div onClick={onChange} className={`w-10 relative h-5 ${value ? "bg-green-200" : "bg-red-200"} duration-300 hover:cursor-pointer rounded-full`}>
      <span className={`h-4 w-4 rounded-full  inline-block absolute ${value ? " bg-green-500 left-[40%] md:left-[50%]" : "bg-red-500 left-1"} duration-300 inset-y-0 my-auto`}></span>
    </div>
  )
}

export default CustomSwitch;
