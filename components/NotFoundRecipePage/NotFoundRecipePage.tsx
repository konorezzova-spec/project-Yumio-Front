import Image from "next/image";
import Container from "../Container/Container";
import css from "./NotFoundRecipePage.module.css";
import notFoundImg from "/public/not_found_img.png";
import Link from "next/link";

export default function NotFoundRecipePage() {
  return (
    <Container className={css.not_found}>
      <div className={css.img_box}>
        <Image
          className={css.img}
          src={notFoundImg}
          alt="Image of empty plate"
          width={600}
          height={438}
          priority
          placeholder="blur"
        />
      </div>

      <div>
        <h1>404</h1>
        <p>Recipe not found</p>
      </div>

      <Link href="/recipes/filter/all">
        <svg className={css.svg} width="10" height="9" aria-hidden="true">
          <use href="/symbol-defs.svg#left-errow" />
        </svg>
        Back to Home
      </Link>
    </Container>
  );
}
