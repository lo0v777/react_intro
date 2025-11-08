import Button from "./Button/Button";

export default function TabsSection(props) {
  return (
    <section className="button-section">
      <Button
        isActive={props.active === "main"}
        onClick={() => props.onChange("main")}
        text="Главная страница"
      ></Button>
      <Button
        isActive={props.active === "feedback"}
        onClick={() => props.onChange("feedback")}
        text="Обратная связь"
      ></Button>
      <Button
        isActive={props.active === "effect"}
        onClick={() => props.onChange("effect")}
        text="effect"
      ></Button>
    </section>
  );
}
