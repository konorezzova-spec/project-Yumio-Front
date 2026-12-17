"use client";

import Container from "../Container/Container";
import Image from "next/image";
import Link from "next/link";
import css from "./Footer.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import { useState } from "react";
import AccessError from "@/components/AccessError/AccessError";
import { useRouter } from "next/navigation";

interface FooterProps {
  year: number;
}

export default function Footer({ year }: FooterProps) {
  const router = useRouter();
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  const [errorAccess, setErrorAccess] = useState(false);
  const handleClick = () => {
    if (isAuthenticated) {
      return router.push("/profile");
    }
    setErrorAccess(true);
  };
  return (
    <>
      <footer className={css.footer}>
        <Container className={css.footer_container}>
          <Link
            className={css.home_link}
            href="/recipes/filter/all#hero"
            aria-label="Home"
          >
            <Image
              className={css.logo}
              src="/logo.svg"
              alt="logo"
              width={32}
              height={30}
              priority
            />
            Yumio
          </Link>
          <p className={css.text}>
            © {year} CookingCompanion. All rights reserved.
          </p>
          <nav aria-label="Main Navigation">
            <ul className={css.navigation}>
              <li>
                <Link href="/recipes/filter/all#hero" className={css.link}>
                  Recipes
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleClick}
                  className={css.link}
                >
                  Account
                </button>
              </li>
            </ul>
          </nav>
        </Container>
      </footer>
      {errorAccess && <AccessError onClose={() => setErrorAccess(false)} />}
    </>
  );
}
