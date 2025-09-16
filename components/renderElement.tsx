"use client";

import { cn } from "@/lib/utils";
import { createElement, useRef } from "react";

export type AllowedElements = "h1" | "h2" | "p" | "blockquote";

const RenderElement = ({
  initValue,
  element,
  elementId,
}: {
  initValue: string;
  element: AllowedElements;
  elementId: string;
}) => {
  const elementRef = useRef<HTMLElement>(null);

  const getElementStyles = (el: AllowedElements): string => {
    switch (el) {
      case "h1":
        return "scroll-m-20 text-4xl font-extrabold tracking-tight text-balance";
      case "h2":
        return "scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0";
      case "p":
        return "leading-7 [&:not(:first-child)]:mt-6";
      case "blockquote":
        return "mt-6 border-l-2 pl-6 italic";
      default:
        return "";
    }
  };

  return createElement(
    element,
    {
      ref: (el: HTMLElement | null) => {
        elementRef.current = el;
      },
      contentEditable: true,
      suppressContentEditableWarning: true,
      className: cn(getElementStyles(element), "focus:outline-none"),
      "data-element-id": elementId,
      onInput: (e: React.FormEvent<HTMLElement>) => {
        console.log("onInput", e);
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
        console.log("onKeyDown", e);
      },
    },
    initValue
  );
};

export default RenderElement;
