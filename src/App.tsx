import { Form } from "@/components/Form/Form"
import styles from "./App.module.css"

export function App() {
  return (
    <>
      <header>
        <h1 className={styles.title}>Buscador del clima</h1>
      </header>
      <div className={styles.container}>
        <Form />
        <p>1</p>
      </div>
    </>
  )
}
