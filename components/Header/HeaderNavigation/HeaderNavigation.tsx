import AuthNavigation from "@/components/AuthNavigation/AuthNavigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./HeaderNavigation.module.css";

interface HeaderNavigationProps {
  onClick: () => void;
}

export default function HeaderNavigation({ onClick }: HeaderNavigationProps) {
  const pathname = usePathname();
  return (
    <ul className={css.nav}>
      <li className={css.navItem}>
        <Link
          href="/recipes/filter/all#hero"
          prefetch={false}
          className={`${css.navLink} ${
            pathname.startsWith("/recipes") ? css.active : ""
          }`}
        >
          Recipes
        </Link>
      </li>
      <AuthNavigation onClick={onClick} />
    </ul>
  );
}
