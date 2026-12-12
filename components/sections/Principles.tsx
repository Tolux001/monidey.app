import { Compass, Eye, Target } from "@/components/ui/Icons";

const principles = [
  {
    icon: Eye,
    title: "Clear by default",
    text: "Balance, cash flow and spending sit in one calm overview.",
  },
  {
    icon: Compass,
    title: "Built for everyday life",
    text: "Monthly category limits that follow how you really spend.",
  },
  {
    icon: Target,
    title: "A plan you can steer",
    text: "Set savings targets and watch progress build over time.",
  },
];

export function Principles() {
  return (
    <ul className="principles">
      {principles.map((item) => {
        const Icon = item.icon;
        return (
          <li className="principles__item" key={item.title}>
            <span className="principles__icon">
              <Icon />
            </span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
