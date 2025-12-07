// src/App.tsx
import React from 'react';
import { Redirect, Route } from 'react-router-dom';
import {
  IonApp,
  IonRouterOutlet,
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
  setupIonicReact,
} from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { home, list, settings } from 'ionicons/icons';

/* Pages */
import Splash from './pages/Splash';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import ExpensesList from './pages/ExpensesList';
import AddExpense from './pages/AddExpense';
import ExpenseDetails from './pages/ExpenseDetails';
import Settings from './pages/Settings';
import About from './pages/About';

/* Core CSS required for Ionic components */
import '@ionic/react/css/core.css';

/* Basic CSS for Ionic apps */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional utility CSS */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Dark mode */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

/* -------- Tabs Layout -------- */
const Tabs: React.FC = () => (
  <IonTabs>
    <IonRouterOutlet>
      <Route exact path="/tabs/home" component={Home} />
      <Route exact path="/tabs/expenses" component={ExpensesList} />
      <Route exact path="/tabs/settings" component={Settings} />

      {/* redirect bare /tabs to /tabs/home */}
      <Route exact path="/tabs">
        <Redirect to="/tabs/home" />
      </Route>
    </IonRouterOutlet>

    <IonTabBar slot="bottom">
      <IonTabButton tab="home" href="/tabs/home">
        <IonIcon icon={home} />
        <IonLabel>Home</IonLabel>
      </IonTabButton>

      <IonTabButton tab="expenses" href="/tabs/expenses">
        <IonIcon icon={list} />
        <IonLabel>Expenses</IonLabel>
      </IonTabButton>

      <IonTabButton tab="settings" href="/tabs/settings">
        <IonIcon icon={settings} />
        <IonLabel>Settings</IonLabel>
      </IonTabButton>
    </IonTabBar>
  </IonTabs>
);

/* -------- App Root -------- */
const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>

        {/* Public / Auth flow */}
        <Route exact path="/splash" component={Splash} />
        <Route exact path="/login" component={Login} />
        <Route exact path="/register" component={Register} />

        {/* Main app with tabs */}
        <Route path="/tabs" component={Tabs} />

        {/* Extra pages */}
        <Route exact path="/add-expense" component={AddExpense} />
        <Route exact path="/expense/:id" component={ExpenseDetails} />
        <Route exact path="/about" component={About} />

        {/* Default redirect */}
        <Route exact path="/">
          <Redirect to="/splash" />
        </Route>

      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
