import React from 'react'

/**
 * CustomBullet component.
 * Renders a stylized bullet point using skewed divs.
 */
const CustomBullet = () => {
    return (
        <div className="w-[16px] h-[32px] md:w-[20px] md:h-[38px] relative">
            <div className="absolute w-full h-full -top-[6px]  -left-[9px] -skew-x-6 bg-primary translate-x-1 md:translate-x-0"></div>
            <div className="absolute w-full h-full inset-0 bg-primary2 -skew-x-6 z-10 translate-x-1 md:translate-x-0"></div>
        </div>
    )
}

export default CustomBullet
