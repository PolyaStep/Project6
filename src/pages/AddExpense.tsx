import React, { useState } from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonSelect,
  IonSelectOption,
  IonDatetime,
  IonButton,
} from "@ionic/react";
import { useHistory } from "react-router-dom";

const AddExpense: React.FC = () => {
  const history = useHistory();

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState<string>(
    new Date().toISOString()
  );

  const handleSave = () => {
    // FRONTEND ONLY for now
    // Later: save to Firebase / backend
    console.log({
      title,
      amount,
      category,
      date,
    });

    history.goBack(); // return to previous page
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Add Expense</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Title</IonLabel>
          <IonInput
            value={title}
            placeholder="e.g. Groceries"
            onIonChange={(e) => setTitle(e.detail.value || "")}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Amount</IonLabel>
          <IonInput
            type="number"
            value={amount}
            placeholder="e.g. 25"
            onIonChange={(e) => setAmount(e.detail.value || "")}
          />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Category</IonLabel>
          <IonSelect
            value={category}
            placeholder="Select category"
            onIonChange={(e) => setCategory(e.detail.value)}
          >
            <IonSelectOption value="food">Food</IonSelectOption>
            <IonSelectOption value="bills">Bills</IonSelectOption>
            <IonSelectOption value="transport">Transport</IonSelectOption>
            <IonSelectOption value="shopping">Shopping</IonSelectOption>
            <IonSelectOption value="other">Other</IonSelectOption>
          </IonSelect>
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Date</IonLabel>
          <IonDatetime
            presentation="date"
            value={date}
            onIonChange={(e) => setDate(e.detail.value as string)}
          />
        </IonItem>

        <IonButton
          expand="block"
          className="ion-margin-top"
          onClick={handleSave}
        >
          Save Expense
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default AddExpense;
