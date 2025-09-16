"use client";

import RenderElement, { AllowedElements } from "./renderElement";

type ElementData = {
  id: string;
  type: AllowedElements;
  value: string;
};

const initialElements: ElementData[] = [
  { id: "1", type: "h1", value: "Title" },
  { id: "2", type: "h2", value: "The People of the Kingdom" },
  {
    id: "3",
    type: "p",
    value:
      "The king, seeing how much happier his subjects were, realized the error of his ways and repealed the joke tax.",
  },
  { id: "4", type: "h2", value: "The People of the Kingdom" },
  {
    id: "5",
    type: "blockquote",
    value:
      "After all, everyone enjoys a good joke, so it's only fair that they should pay for the privilege.",
  },
];

const Article = () => {
  return (
    <article className="max-w-4xl mx-auto select-text">
      <section>
        {initialElements.map(element => (
          <RenderElement
            key={element.id}
            initValue={element.value}
            element={element.type}
            elementId={element.id}
          />
        ))}
      </section>
    </article>
  );
};

export default Article;
