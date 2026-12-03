import { LegendList, Swatch } from "./styles";

type LegendProps = {
  items: { label: string; color: string; shape?: "square" | "line" }[];
};

function Legend({ items }: LegendProps) {
  return (
    <LegendList>
      {items.map((item) => (
        <li key={item.label}>
          <Swatch
            style={{
              backgroundColor: item.color,
              height: item.shape === "line" ? 3 : 10,
              width: item.shape === "line" ? 14 : 10,
            }}
          />
          {item.label}
        </li>
      ))}
    </LegendList>
  );
}

export { Legend };
