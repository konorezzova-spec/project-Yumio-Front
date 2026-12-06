import Link from "next/link";
import Container from "../Container/Container";
import css from "./SearchNotFound.module.css";

export default function SearchNotFound() {
  return (
    <Container className={css.no_recipes}>
      <h3>We&#39;re sorry! We were not able to find a match.</h3>
      <Link href="/recipes/filter/all" className={css.link}>
        Reset serach and filters
      </Link>
    </Container>
  );
}
