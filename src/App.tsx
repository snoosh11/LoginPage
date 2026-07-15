import React, { useState } from "react";
import { BrowserRouter, Redirect, Route, Switch } from "react-router-dom";
import { CssBaseline, ThemeProvider } from "@material-ui/core";
import theme from "./theme";
import LoginPage from "./LoginPage";
import SignUpPage from "./SignUpPage";
import ForgotPasswordPage from "./ForgotPasswordPage";
import EmailConfirmedPage from "./EmailConfirmedPage";
import TermsAndConditionsPage from "./TermsAndConditionsPage";
import { locales } from "./locales";
import type { LanguageCode } from "./types";

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>("UA");
  const t = locales[language];

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Switch>
          <Route
            path="/login"
            render={() => (
              <LoginPage
                t={t}
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
          />
          <Route
            path="/register"
            render={() => (
              <SignUpPage
                t={t}
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
          />
          <Route
            path="/email-confirmed"
            render={() => (
              <EmailConfirmedPage
                t={t}
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
          />
          <Route
            path="/terms-and-conditions"
            render={() => (
              <TermsAndConditionsPage
                t={t}
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
          />
          <Route
            path="/forgot-password"
            render={() => (
              <ForgotPasswordPage
                t={t}
                language={language}
                onLanguageChange={setLanguage}
              />
            )}
          />
          <Redirect to="/login" />
        </Switch>
      </BrowserRouter>
    </ThemeProvider>
  );
}
