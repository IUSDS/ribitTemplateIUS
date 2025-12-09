
import React from 'react'
import AboutUs2 from '../AboutUs/AboutUs2'

/**
 * Benefits component.
 * Displays a list of benefits using the AboutUs2 component for layout.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.standardEquipmentData - Data containing benefits list.
 */
export default function Benefits({ standardEquipmentData }) {
  return (
    <section className='flex flex-col gap-6 w-full '>
      {
        standardEquipmentData.benefits.map((item, index) => {
          return <AboutUs2 key={index} direction={item.direction} abtUsImg={item.img} heading1={item.heading1} text={item.text} text2={item.text2} text3={item.text3} />
        })
      }
    </section>
  )
}
