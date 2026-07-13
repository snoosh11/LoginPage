import React from "react";
import { Box, Button, Paper, Typography } from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { Link as RouterLink, useLocation } from "react-router-dom";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import EmailOutlinedIcon from "@material-ui/icons/EmailOutlined";
import ExitToAppIcon from "@material-ui/icons/ExitToApp";
import PageHeader from "./components/PageHeader";
import type { PageProps } from "./types";

const useStyles = makeStyles((theme) => ({
  root: {
    backgroundColor: theme.palette.background.default,
    minHeight: "100vh",
  },
  main: {
    minHeight: "calc(100vh - 111px)",
    width: "100%",
    minWidth: 0,
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: theme.spacing(4, 2),
    [theme.breakpoints.up("md")]: {
      padding: theme.spacing(9, 3, 7),
    },
  },
  paper: {
    width: "100%",
    maxWidth: 520,
    minWidth: 0,
    boxSizing: "border-box",
    padding: theme.spacing(3),
    borderRadius: 32,
    border: "1px solid rgba(17,24,39,0.08)",
    boxShadow: "0 24px 70px rgba(17,24,39,0.10)",
    backgroundColor: "rgba(255,255,255,0.96)",
    textAlign: "center",
    [theme.breakpoints.down("xs")]: {
      maxWidth: "calc(100vw - 32px)",
    },
    [theme.breakpoints.up("sm")]: {
      padding: theme.spacing(4.5),
    },
  },
  successBox: {
    width: 72,
    height: 72,
    borderRadius: 22,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto",
    marginBottom: theme.spacing(3),
    backgroundColor: "rgba(18,183,60,0.09)",
    color: "#12b738",
    [theme.breakpoints.down("xs")]: {
      width: 64,
      height: 64,
      borderRadius: 20,
    },
  },
  successIcon: {
    fontSize: 42,
    [theme.breakpoints.down("xs")]: {
      fontSize: 36,
    },
  },
  title: {
    color: theme.palette.text.primary,
    fontSize: 30,
    fontWeight: 900,
    letterSpacing: "-0.035em",
    lineHeight: 1.15,
    marginBottom: theme.spacing(1.5),
    [theme.breakpoints.up("sm")]: {
      fontSize: 36,
    },
  },
  description: {
    maxWidth: 440,
    margin: "0 auto",
    color: theme.palette.text.secondary,
    fontSize: 16,
    lineHeight: 1.7,
    marginBottom: theme.spacing(3),
    [theme.breakpoints.down("xs")]: {
      fontSize: 16,
    },
  },
  emailPill: {
    width: "fit-content",
    maxWidth: "100%",
    minWidth: 0,
    minHeight: 56,
    margin: "0 auto",
    marginBottom: theme.spacing(3),
    padding: theme.spacing(1.25, 2.5),
    borderRadius: 28,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing(1.5),
    color: "#f26f00",
    backgroundColor: "rgba(255,138,0,0.09)",
    [theme.breakpoints.down("xs")]: {
      width: "100%",
      minHeight: 56,
      padding: theme.spacing(1.25, 2),
    },
  },
  emailIcon: {
    fontSize: 24,
    flexShrink: 0,
  },
  emailText: {
    color: "inherit",
    fontSize: 16,
    fontWeight: 600,
    minWidth: 0,
    flex: 1,
    overflowWrap: "anywhere",
    [theme.breakpoints.down("xs")]: {
      fontSize: 15,
    },
  },
  loginButton: {
    height: 54,
    borderRadius: 18,
    fontSize: 16,
    fontWeight: 800,
    textTransform: "uppercase",
    boxShadow: "0 14px 30px rgba(255,138,0,0.32)",
    [theme.breakpoints.down("xs")]: {
      height: 58,
      fontSize: 17,
    },
  },
  buttonIcon: {
    fontSize: 22,
    marginRight: theme.spacing(1),
  },
  supportText: {
    color: theme.palette.text.secondary,
    fontSize: 14,
    marginTop: theme.spacing(3),
    [theme.breakpoints.down("xs")]: {
      fontSize: 14,
    },
  },
  supportLink: {
    color: "#f26f00",
    textDecoration: "underline",
    textUnderlineOffset: 3,
  },
}));

export default function EmailConfirmedPage({
  t,
  language,
  onLanguageChange,
}: PageProps) {
  const classes = useStyles();
  const location = useLocation();
  const copy = t.emailConfirmed;
  const email =
    new URLSearchParams(location.search).get("email") ||
    "hegneiyide@necub.com";

  return (
    <Box className={classes.root}>
      <PageHeader
        t={t}
        language={language}
        onLanguageChange={onLanguageChange}
        showMenu
        showBusinessLabel
      />

      <Box component="main" className={classes.main}>
        <Paper elevation={0} className={classes.paper}>
          <Box className={classes.successBox}>
            <CheckCircleOutlineIcon className={classes.successIcon} />
          </Box>

          <Typography component="h1" className={classes.title}>
            {copy.title}
          </Typography>

          <Typography className={classes.description}>
            {copy.description}
          </Typography>

          <Box className={classes.emailPill}>
            <EmailOutlinedIcon className={classes.emailIcon} />
            <Typography className={classes.emailText}>{email}</Typography>
          </Box>

          <Button
            component={RouterLink}
            to="/login"
            variant="contained"
            color="primary"
            fullWidth
            className={classes.loginButton}
          >
            <ExitToAppIcon className={classes.buttonIcon} />
            {copy.login}
          </Button>

          <Typography className={classes.supportText}>
            {copy.loginProblem}{" "}
            <a
              href="https://t.me/vooptysupport"
              target="_blank"
              rel="noopener noreferrer"
              className={classes.supportLink}
            >
              {copy.contactSupport}
            </a>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
