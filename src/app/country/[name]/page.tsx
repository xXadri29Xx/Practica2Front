"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getCountryByName } from "@/lib/api/country";
import { Country } from "@/types";
import styles from "./CountryDetail.module.css";

const CountryDetail = () => {
  const { name } = useParams();
  const router = useRouter();

  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;

    getCountryByName(String(name))
      .then(setCountry)
      .finally(() => setLoading(false));
  }, [name]);

  if (loading) return <h2>Cargando...</h2>;

  if (!country) return <h2>País no encontrado</h2>;

  return (
    <div className={styles.container}>
      <button onClick={() => router.push("/")}>
        Volver
      </button>

      <h1>{country.name.official}</h1>

      <img
        src={country.flags.png}
        alt={country.name.common}
      />

      <p><strong>Capital:</strong> {country.capital?.[0]}</p>
      <p><strong>Región:</strong> {country.region}</p>
      <p><strong>Población:</strong> {country.population?.toLocaleString()}</p>

      {country.languages && (
        <p>
          <strong>Idiomas:</strong>{" "}
          {Object.values(country.languages).join(", ")}
        </p>
      )}
    </div>
  );
}

export default CountryDetail;