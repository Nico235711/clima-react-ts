import { Form } from "@/components/Form/Form"
import styles from "./App.module.css"
import { useWeather } from "@/hooks/useWeather"

export function App() {
  const { fetchWeather } = useWeather()
  
  return (
    <>
      <header>
        <h1 className={styles.title}>Buscador del clima</h1>
      </header>
      <div className={styles.container}>
        <Form fetchWeather={fetchWeather} />
        <p>1</p>
      </div>
    </>
  )
}
