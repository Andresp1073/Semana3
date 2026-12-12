import { AlertTriangle, Info, X } from "lucide-react";
import { useProtocolData } from "../../state/protocolContext";
import { classNames } from "../../utils/classNames";
import styles from "./StorageNotice.module.css";

export function StorageNotice() {
  const { storageNotice, dismissStorageNotice } = useProtocolData();

  if (!storageNotice) {
    return null;
  }

  const isError = storageNotice.level === "error";
  const Icon = isError ? AlertTriangle : Info;

  return (
    <div className={classNames("container", styles.wrapper)}>
      <div
        className={classNames(styles.notice, isError && styles.error)}
        role={isError ? "alert" : "status"}
      >
        <Icon
          size={19}
          strokeWidth={1.9}
          aria-hidden="true"
          className={styles.icon}
        />
        <p className={styles.message}>{storageNotice.message}</p>
        <button
          type="button"
          className={styles.close}
          onClick={dismissStorageNotice}
          aria-label="Cerrar aviso de almacenamiento"
        >
          <X size={17} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
