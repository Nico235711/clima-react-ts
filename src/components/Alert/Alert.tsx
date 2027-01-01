import type { PropsWithChildren } from "react";
import styles from './Alert.module.css'

export function Alert({ children }: PropsWithChildren) {
  return (
    <p className={styles.error}>{children}</p>
  )
}
