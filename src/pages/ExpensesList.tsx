import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonText,
  IonButtons,
  IonButton,
} from "@ionic/react";
import { useHistory } from "react-router-dom";

interface Expense {
  id: number;
  title: string;
  category: string;
  amount: number;
  date: string;
}

const mockExpenses: Expense[] = [
  {
    id: 1,
    title: "Groceries",
    category: "Food",
    amount: 52.9,
    date: "2025-12-01",
  },
  {
    id: 2,
    title: "Internet Bill",
    category: "Utilities",
    amount: 35.0,
    date: "2025-12-03",
  },
  {
    id: 3,
    title: "Bus Ticket",
    category: "Transport",
    amount: 3.5,
    date: "2025-12-05",
  },
];

const ExpensesList: React.FC = () => {
  const history = useHistory();

  const openExpense = (id: number) => {
    history.push(`/expense/${id}`);
  };

  const goToAddExpense = () => {
    history.push("/add-expense");
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Expenses</IonTitle>
          <IonButtons slot="end">
            <IonButton onClick={goToAddExpense}>Add</IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <IonList>
          {mockExpenses.map((expense) => (
            <IonItem
              key={expense.id}
              button
              onClick={() => openExpense(expense.id)}
            >
              <IonLabel>
                <h2>{expense.title}</h2>
                <p>
                  {expense.category} • {expense.date}
                </p>
              </IonLabel>

              <IonText slot="end">
                {expense.amount.toFixed(2)} €
              </IonText>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default ExpensesList;
