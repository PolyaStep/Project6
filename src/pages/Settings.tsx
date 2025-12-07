// src/pages/Settings.tsx
import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonText,
} from "@ionic/react";

const Settings: React.FC = () => {
  const [monthlyBudget, setMonthlyBudget] = useState<string>("1500");
  const [currency, setCurrency] = useState<string>("EUR");
  const [message, setMessage] = useState<string>("");

  const handleSave = () => {
    // For now just show a simple confirmation message.
    // Later you can connect this to Firebase / backend.
    setMessage("Settings saved (local only for now).");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Settings</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonList>
          <IonItem>
            <IonLabel position="stacked">Monthly Budget</IonLabel>
            <IonInput
              type="number"
              value={monthlyBudget}
              onIonChange={(e) => setMonthlyBudget(e.detail.value || "")}
              placeholder="Enter monthly budget"
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Currency</IonLabel>
            <IonInput
              value={currency}
              onIonChange={(e) => setCurrency(e.detail.value || "")}
              placeholder="e.g. EUR, USD"
            />
          </IonItem>
        </IonList>

        <div style={{ marginTop: "16px" }}>
          <IonButton expand="block" onClick={handleSave}>
            Save Settings
          </IonButton>
        </div>

        <div style={{ marginTop: "24px" }}>
          <IonText color="medium">
            <p>
              In the final version, these settings can be stored in Firebase
              per user. For now, they only live in the app state and reset when
              you reload.
            </p>
          </IonText>
        </div>

        <div style={{ marginTop: "8px" }}>
          {message && (
            <IonText color="success">
              <p>{message}</p>
            </IonText>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Settings;
