import { countries } from "@/data/countries";
import styles from "./Form.module.css"
import { useState, type ChangeEvent } from "react";
import type { Pair } from "@/types";

const INITIAL_FORM_STATE: Pair = {
  country: "",
  city: ""
}

export function Form() {
  const [query, setQuery] = useState(INITIAL_FORM_STATE)
  const change = (e: ChangeEvent) => { third }
  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="country">País</label>
        <select name="country" id="country" value={query.country}>
          <option value="">Seleccione</option>
          {countries.map(({ code, name }) => (
            <option value={code} key={code}>{name}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label htmlFor="city">Ciudad</label>
        <input
          type="text"
          name="city"
          id="city"
          placeholder="Ingrese su ciudad"
          value={query.city} 
        />
      </div>
      <button type="submit" className={styles['btn-search']}>Buscar</button>
    </form>
  )
}
