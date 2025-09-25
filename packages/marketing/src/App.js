import React from "react";
import { BrowserRouter, Route, Switch } from 'react-router-dom';
import { StylesProvider } from "@material-ui/core";
import Landing from './components/Landing';
import Pricing from './components/Pricing';

const App = () => {
  return <StylesProvider injectFirst>
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={Landing} />
        <Route exact path="/pricing" component={Pricing} />
      </Switch>
    </BrowserRouter>
  </StylesProvider>
};

export default App;
