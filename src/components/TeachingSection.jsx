import { way } from "../data";
import ListItems from "../components/WayToTeach";

export default function TeachingSection() {
  return (
    <section>
      <h3>Наш подход к обучению</h3>
      <ul>
        {way.map((item) => (
          <ListItems
            key={item.title}
            title={item.title}
            description={item.description}
          />
        ))}
      </ul>
    </section>
  );
}
