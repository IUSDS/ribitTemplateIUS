import React from "react";

/**
 * ExclusionCard component.
 * Displays a card with a question/title and an answer/description, used for warranty exclusions or features.
 *
 * @param {Object} props - Component props.
 * @param {string} props.type - Type of card (e.g., "warranty").
 * @param {string} props.question - The heading or question text.
 * @param {string} props.answer - The body text or answer.
 * @param {string} [props.height] - Optional height for the card.
 * @param {string} [props.minHeight] - Optional minimum height.
 */
export default function ExclusionCard(props) {
  return (
    <div
      className={`w-full group flex p-[1em] shadow-lg gap-4 ${props.type === "warranty" ? "md:min-h-[270px] " : "md:min-h-[230px] "
        } md:min-h-[270px] rounded-[10px] flex-col md:w-[35vw]  lg:w-[22vw] xl:w-[19vw]`}
    >
      {props.question && (
        <div className="flex ">
          <p className="text-secondary dark:text-textPrimary text-[18px]">{props.question}</p>
        </div>
      )}

      {props.answer && <p className="text-[14px] text-textPrimary">{props.answer}</p>}
    </div>
  );
}
