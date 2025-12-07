import { IonPage, IonContent, IonButton, IonText } from "@ionic/react";
import { useHistory } from "react-router-dom";

const Onboarding: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonContent
        fullscreen
        className="ion-padding ion-text-center"
        style={{ backgroundColor: "#1e5bb8" }}
      >
        <IonText color="light">
          <h2 style={{ marginTop: "30%" }}>
            Track your app finances
            in one place
          </h2>
          <p>Simple · Clear · Fast</p>
        </IonText>

        <IonButton
          shape="round"
          color="light"
          style={{ marginTop: "40px" }}
          onClick={() => history.push("/login")}
        >
          Next
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Onboarding;
