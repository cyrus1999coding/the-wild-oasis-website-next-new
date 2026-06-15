"use client";

import Button from "@mui/material/Button";
import { useState, ReactNode } from "react";
// import Logo from "@/app/_components/Logo";

// v1 is worked well

type TextExpanderProps = {
  children: ReactNode;
  limit?: number;
};

function TextExpander({ children, limit = 40 }: TextExpanderProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const isString = typeof children === "string";

  const words = isString ? children.split(" ") : [];
  const displayText =
    isExpanded || !isString
      ? children
      : words.slice(0, limit).join(" ") + (words.length > limit ? "..." : "");

  return (
    <span>
      {displayText}
      {isString && (
        <>
          <Button
            // className="text-primary-700 border-b border-primary-700 leading-3 pb-1"
            variant="outlined"
            color="inherit"
            onClick={() => setIsExpanded((p) => !p)}
          >
            {isExpanded ? "Show less" : "Show more"}
          </Button>
          {/* For test lets import <Logo /> Server Component into this*/}
          {/* <Logo /> */}
        </>
      )}
    </span>
  );
}

export default TextExpander;
