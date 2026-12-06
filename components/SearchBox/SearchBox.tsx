"use client";

import { useState } from "react";
import css from "./SearchBox.module.css";
import Container from "@/components/Container/Container";

interface SearchBoxProps {
  onSubmit: (topic: string) => void;
}

export default function SearchBox({ onSubmit }: SearchBoxProps) {
  const [error, setError] = useState("");

  const requestRegex = /^[A-Za-z]+(?:\s+[A-Za-z]+)*$/;

  const handleSubmit = (formData: FormData) => {
    const rawSearch = formData.get("search") as string;
    const search = rawSearch.trim();

    if (search !== "") {
      if (search.length < 2 || search.length > 20) {
        setError("Please enter 2-20 characters!");
        return;
      }

      if (!requestRegex.test(search)) {
        setError("Please use English letters and spaces only!");
        return;
      }
    }

    setError("");
    onSubmit(search);
  };

  return (
    <section id="hero" className={css.section}>
      <Container className={css.search_container}>
        <h1 className={css.header}>Plan, Cook, and Share Your Flavors</h1>
        <form action={handleSubmit} className={css.form} noValidate>
          <div className={css.input_wrapper}>
            <input
              name="search"
              type="text"
              className={`${css.input} ${error ? css.invalid : ""}`}
              placeholder="Search recipes"
              minLength={2}
              maxLength={20}
              pattern="[A-Za-z]+( +[A-Za-z]+)*"
              title="Enter 2-20 characters using English letters and spaces"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "search-error" : undefined}
              onChange={() => setError("")}
            />

            {error && <p className={css.error}>{error}</p>}
          </div>
          <button type="submit" className={css.button}>
            Search
          </button>
        </form>
      </Container>
    </section>
  );
}
