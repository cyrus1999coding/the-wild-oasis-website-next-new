import { useState, ReactNode } from "react";

type TextExpanderProps = {
  children: string;
};

function TextExpander({ children }: TextExpanderProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const words = children.split(" ");
  const displayText = isExpanded
    ? children
    : words.slice(0, 40).join(" ") + (words.length > 40 ? "..." : "");

  return (
    <span>
      {displayText}{" "}
      <button
        className="text-primary-700 border-b border-primary-700 leading-3 pb-1"
        onClick={() => setIsExpanded((prev) => !prev)}
      >
        {isExpanded ? "Show less" : "Show more"}
      </button>
    </span>
  );
}

export default TextExpander;
