import React, { useEffect } from "react";
import {
  IonPage,
  IonContent,
  IonText,
} from "@ionic/react";
import { useHistory } from "react-router-dom";

const Splash: React.FC = () => {
  const history = useHistory();

  useEffect(() => {
    // Simulate loading screen (later: auth check)
    const timer = setTimeout(() => {
      history.replace("/login");
    }, 1500);

    return () => clearTimeout(timer);
  }, [history]);

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="ion-padding ion-text-center"
      >
        <IonText>
          <h1>Finance Tracker</h1>
          <p>Manage your expenses easily</p>
        </IonText>
      </IonContent>
    </IonPage>
  );
};

export default Splash;
