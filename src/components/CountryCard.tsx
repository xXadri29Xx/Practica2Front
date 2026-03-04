"use client";

import Link from "next/link";
import { Country } from "@/types";
import styles from "./CountryCard.module.css";

const CountryCard = ({ country }: { country: Country }) => (
  <Link href={`/country/${country.name.common.toLowerCase()}`}>
    <div className={styles.card}>
      <img src={country.flags.png}/>
      <h3>{country.name.common}</h3>
    </div>
  </Link>
);

export default CountryCard;