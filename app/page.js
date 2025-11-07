import Image from "next/image";
import styles from "./page.module.css";
import FetchData from "@/compnents/fetchData/FetchData";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <FetchData />
      </main>
    </div>
  );
}


