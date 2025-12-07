import React from "react";
import {
  IonPage,
  IonContent,
  IonText,
  IonButton,
  IonIcon,
} from "@ionic/react";
import {
  logoLinkedin,
  logoInstagram,
  logoTwitter,
  shareSocial,
} from "ionicons/icons";
import { useHistory } from "react-router-dom";
import "./Splash.css";

const Splash: React.FC = () => {
  const history = useHistory();

  return (
    <IonPage>
      <IonContent fullscreen className="splash-content">
        {/* TOP CONTENT */}
        <div className="splash-top">
          <div className="splash-dollar">$</div>

          <IonText className="splash-welcome">Welcome to</IonText>
          <IonText className="splash-title">SmartBudget</IonText>
          <IonText className="splash-subtitle">
            Manage your expenses easily
          </IonText>
        </div>

        {/* BUTTON */}
        <IonButton
          className="splash-button"
          onClick={() => history.push("/login")}
        >
          GET STARTED
        </IonButton>

        {/* FOOTER ICONS */}
        <div className="splash-footer">
          <div className="footer-left">
            <IonIcon icon={logoLinkedin} />
            <IonIcon icon={logoInstagram} />
            <IonIcon icon={logoTwitter} />
          </div>
          <IonIcon icon={shareSocial} />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Splash;
