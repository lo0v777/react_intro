import { buttons } from "../data";
import TeachingSection from "./TeachingSection";
import Button from "./Button/Button";
import { useState } from "react";


export default function DifferencesSection() {
  const [content, setContent] = useState(null);
  console.log("App content render");
  function handleClick(type) {
    console.log("click~~~~~~~~~~~~~~~~>>>>>", type);
    setContent(type);
  }
  return (
    <section>
      <TeachingSection />
      <h3>Чем мы отличаемся от других</h3>
      <Button
        isActive={content === "button1"}
        text="Button1"
        onClick={() => handleClick("button1")}
      />
      <Button
        isActive={content === "button2"}
        text="Button2"
        onClick={() => handleClick("button2")}
      />
      {!content ? <p>Нажми на кнопку</p> : null}
      {content ? <p>{buttons[content]}</p> : null}
    </section>
  );
}
