// src/pages/About.tsx
import React from "react";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonContent,
  IonText,
} from "@ionic/react";

const About: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonBackButton defaultHref="/tabs/settings" />
          </IonButtons>
          <IonTitle>About</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonText>
          <h2>Finance Tracker</h2>
        </IonText>
        <IonText>
          <p>
            Finance Tracker is a simple personal budgeting app designed to help you
            keep track of your daily expenses, monthly budgets, and overall
            spending habits.
          </p>
          <p>
            With this app, you can:
          </p>
          <ul>
            <li>Log your expenses quickly</li>
            <li>See an overview of your monthly spending</li>
            <li>Compare your expenses against your budget</li>
            <li>Review your expense history</li>
          </ul>
          <p>
            This application was created as part of a mobile app development course
            using the Ionic framework and React. The goal of the project is to
            practice the full app lifecycle: design in Figma, implementation in
            Ionic, and version control with Git.
          </p>
          <p>
            Thank you for using Finance Tracker!
          </p>
        </IonText>
      </IonContent>
    </IonPage>
  );
};

export default About;
