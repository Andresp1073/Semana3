import { CheckCircle2 } from "lucide-react";
import { classNames } from "../../utils/classNames";
import styles from "./CheckList.module.css";

interface CheckListProps {
  items: string[];
  compact?: boolean;
}

export function CheckList({ items, compact = false }: CheckListProps) {
  return (
    <ul className={classNames(styles.list, compact && styles.compact)}>
      {items.map((item) => (
        <li key={item}>
          <CheckCircle2 size={17} strokeWidth={1.9} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
