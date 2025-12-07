// src/pages/ExpenseDetails.tsx
import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonText,
} from "@ionic/react";
import { useParams } from "react-router-dom";

interface RouteParams {
  id: string;
}

interface Expense {
  id: number;
  title: string;
  amount: number;
  category: string;
  date: string;
  note?: string;
}

const mockExpenses: Expense[] = [
  {
    id: 1,
    title: "Groceries",
    amount: 52.9,
    category: "Food",
    date: "2025-12-01",
    note: "Weekly shopping",
  },
  {
    id: 2,
    title: "Internet Bill",
    amount: 35.0,
    category: "Utilities",
    date: "2025-12-03",
    note: "Monthly subscription",
  },
];

const ExpenseDetails: React.FC = () => {
  const { id } = useParams<RouteParams>();
  const expense = mockExpenses.find((e) => e.id === Number(id));

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/expenses" />
          </IonButtons>
          <IonTitle>Expense Details</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {!expense ? (
          <IonText color="medium">
            <p>Expense not found.</p>
          </IonText>
        ) : (
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>{expense.title}</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonItem lines="none">
                <IonLabel>
                  <strong>Amount</strong>
                </IonLabel>
                <IonText>{expense.amount.toFixed(2)} €</IonText>
              </IonItem>

              <IonItem lines="none">
                <IonLabel>
                  <strong>Category</strong>
                </IonLabel>
                <IonText>{expense.category}</IonText>
              </IonItem>

              <IonItem lines="none">
                <IonLabel>
                  <strong>Date</strong>
                </IonLabel>
                <IonText>{expense.date}</IonText>
              </IonItem>

              {expense.note && (
                <IonItem lines="none">
                  <IonLabel>
                    <strong>Note</strong>
                  </IonLabel>
                  <IonText>{expense.note}</IonText>
                </IonItem>
              )}
            </IonCardContent>
          </IonCard>
        )}
      </IonContent>
    </IonPage>
  );
};

export default ExpenseDetails;
