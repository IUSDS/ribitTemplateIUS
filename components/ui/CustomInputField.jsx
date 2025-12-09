import React from 'react'

/**
 * CustomInputField component.
 * A stylized input field with an icon and animated bottom border.
 *
 * @param {Object} props - Component props.
 * @param {Function} props.onChange - Change handler function.
 * @param {string} props.value - Input value.
 * @param {boolean} props.disabled - Whether the input is disabled.
 * @param {React.ReactNode} props.icon - Icon to display inside the input container.
 * @param {string} props.placeholder - Placeholder text.
 * @param {string} [props.type] - Input type (default: "text").
 */
const CustomInputField = ({ onChange, value, disabled, icon, placeholder, type }) => {
    return (
        <div className="w-full  group relative flex gap-2 justify-center items-center">
            <div className="flex gap-2 justify-between items-center px-2 border-secondary dark:border-white/20 border-b-[1px] w-full">
                <input
                    disabled={disabled}
                    placeholder={placeholder}
                    type={type ?? "text"}
                    value={value}
                    className="w-full h-[60px]  bg-transparent dark:placeholder:text-textPrimary placeholder:text-secondary focus:outline-none"
                    onChange={onChange}
                />
                {icon}
            </div>
            <div className="absolute left-0 bottom-0 w-0 group-hover:w-full duration-500 border-b-2 border-textPrimary"></div>
        </div>
    )
}

export default CustomInputField
