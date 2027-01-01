import { countries } from "@/data/countries";
import styles from "./Form.module.css"
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { Pair } from "@/types";
import { Alert } from "@/components/Alert/Alert";

const INITIAL_FORM_STATE: Pair = {
  country: "",
  city: ""
}

type FormProps = {
  fetchWeather: (pair: Pair) => Promise<void>
}

export function Form({ fetchWeather }: FormProps) {
  const [pair, setPair] = useState(INITIAL_FORM_STATE)
  const [error, setError] = useState("")
  const handleChange = (e: ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    setPair({
      ...pair,
      [e.target.id]: e.target.value
    })
  }
  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (Object.values(pair).includes("")) {
      setError("Todos los campos son obligatorios")
      setTimeout(() => {
        setError("")
      }, 1500);
      return
    }
    fetchWeather(pair)
    setPair(INITIAL_FORM_STATE)
  }
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {error && <Alert>{error}</Alert>}
      <div className={styles.field}>
        <label htmlFor="country">País</label>
        <select
          name="country"
          id="country"
          value={pair.country}
          onChange={handleChange}
        >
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
          value={pair.city} 
          onChange={handleChange}
        />
      </div>
      <button type="submit" className={styles['btn-search']}>Buscar</button>
    </form>
  )
}
