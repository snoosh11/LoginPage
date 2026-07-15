import React from "react";
import { AppBar, Box, Container } from "@material-ui/core";
import { Link as RouterLink } from "react-router-dom";
import MenuIcon from "@material-ui/icons/Menu";
import LanguageMenu from "../LanguageMenu";
import type { PageHeaderProps } from "../../types";
import styles from "./PageHeader.module.css";

export default function PageHeader({
  t,
  language,
  onLanguageChange,
  logoTo = "/login",
  showMenu = false,
  showBusinessLabel = false,
}: PageHeaderProps) {
  return (
    <AppBar position="static" elevation={0} className={styles.appBar}>
      <Container
        maxWidth="lg"
        className={`${styles.container} ${showBusinessLabel ? styles.businessHeader : ""}`}
      >
        {showMenu && (
          <Box component="span" aria-hidden="true" className={styles.menuButton}>
            <MenuIcon />
          </Box>
        )}
        <RouterLink to={logoTo} className={styles.brand}>
          <span className={`${styles.logo} ${showBusinessLabel ? styles.businessLogo : ""}`}>
            voopty
          </span>
          {showBusinessLabel && (
            <span className={styles.businessLabel}>For Business</span>
          )}
        </RouterLink>
        <Box className={styles.spacer} />
        <Box className={styles.navGroup}>
          <RouterLink to="/register" className={`${styles.navLink} ${styles.joinLink}`}>
            {t.nav.join}
          </RouterLink>
          <RouterLink to="/login" className={`${styles.navLink} ${styles.loginLink}`}>
            {t.nav.login}
          </RouterLink>
          <LanguageMenu
            language={language}
            onLanguageChange={onLanguageChange}
            className={styles.navLink}
          />
        </Box>
      </Container>
    </AppBar>
  );
}
