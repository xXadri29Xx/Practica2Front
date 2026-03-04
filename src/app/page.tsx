"use client";

import { useEffect, useState } from "react";
import { getAllCountries } from "@/lib/api/country";
import { Country } from "@/types";
import CountryCard from "@/components/CountryCard";
import styles from "./Home.module.css";

const Home = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getAllCountries().then(setCountries);
  }, []);

  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h1>Explorador de Países</h1>

      <input
        type="text"
        placeholder="Buscar país..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.input}
      />

      <div className={styles.grid}>
        {filteredCountries.map((country) => (
          <CountryCard
            key={country.name.common}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;