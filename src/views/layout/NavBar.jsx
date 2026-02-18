// src/views/layout/NavBar.jsx
import React from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Button,
  Box,
  Typography,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { AnimatePresence } from "framer-motion";

import { BRAND, NAV_LINKS } from "../../models/siteModel";
import useNavController from "../../controllers/useNavController";

const logoSrc = "/images/TakaZaoBio.png";

/* =====================
   COLOR SYSTEM
===================== */
const COLORS = {
  bg: "#1F1F1F",
  surface: "#262626",
  border: "#2E7D32",
  text: "#FAFAFA",
  muted: "#BDBDBD",
  primary: "#2E7D32",
  accent: "#FF9800",
};

/* =====================
   NAV BUTTON (DESKTOP)
===================== */
const NavButton = ({ to, label, active }) => (
      <Button
        href={`#${to}`}
        sx={{
      color: active ? COLORS.accent : COLORS.text,
      fontWeight: 600,
          textTransform: "none",
      fontSize: 15,
      px: 2,
      position: "relative",
      "&:after": {
        content: '""',
        position: "absolute",
        left: "50%",
        bottom: -6,
        width: active ? "24px" : "0px",
        height: "2px",
        background: COLORS.primary,
        transform: "translateX(-50%)",
        transition: "width 0.25s ease",
      },
      "&:hover": {
        color: COLORS.primary,
        background: "transparent",
      },
        }}
      >
        {label}
      </Button>
);

/* =====================
   NAVBAR
===================== */
export default function NavBar() {
  const { open, toggle, close } = useNavController();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [activeLink, setActiveLink] = React.useState("");
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const offset = window.scrollY + 120;
      NAV_LINKS.forEach((l) => {
        const el = document.getElementById(l.id);
        if (!el) return;
        if (offset >= el.offsetTop && offset < el.offsetTop + el.offsetHeight) {
          setActiveLink(l.id);
            }
        });
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          background: COLORS.surface,
          borderBottom: `1px solid ${COLORS.border}`,
          transition: "all 0.25s ease",
        }}
      >
        <Toolbar 
          sx={{ 
            maxWidth: 1400,
            mx: "auto",
            width: "100%",
            px: { xs: 2, md: 4 },
            py: scrolled ? 1 : 1.5,
            transition: "padding 0.25s ease",
          }}
        >
          {/* LOGO */}
          <Box display="flex" alignItems="center" gap={2}>
            <Box
              component="img"
                  src={logoSrc}
              alt={BRAND.name}
              sx={{
                width: scrolled ? 48 : 56,
                height: scrolled ? 48 : 56,
                    objectFit: "contain",
                borderRadius: 2,
                border: `1px solid ${COLORS.border}`,
                p: 0.5,
                transition: "all 0.25s ease",
              }}
                />
                <Box>
              <Typography fontWeight={800} color={COLORS.text}>
                    {BRAND.name}
                  </Typography>
                  <Typography
                    variant="caption"
                sx={{ color: COLORS.primary, fontWeight: 600 }}
                  >
                    {BRAND.tagline}
                  </Typography>
                </Box>
              </Box>

          {/* DESKTOP LINKS */}
          {!isMobile && (
            <Box ml="auto" display="flex" alignItems="center">
              {NAV_LINKS.map((n) => (
                <NavButton 
                  key={n.id} 
                  to={n.id} 
                  label={n.label} 
                  active={activeLink === n.id}
                />
              ))}
            </Box>
          )}

          {/* CTA */}
          {!isMobile && (
              <Button
                href="#contact"
                variant="contained"
                sx={{
                ml: 3,
                bgcolor: COLORS.primary,
                color: COLORS.text,
                fontWeight: 700,
                  textTransform: "none",
                borderRadius: 2,
                px: 3,
                  "&:hover": { 
                  bgcolor: COLORS.accent,
                  },
                }}
              endIcon={<ArrowForwardIcon />}
              >
              Contact
              </Button>
          )}

          {/* MOBILE MENU */}
          {isMobile && (
                <IconButton
                  onClick={toggle}
                  sx={{
                ml: "auto",
                color: COLORS.text,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 2,
                  }}
                >
              <MenuIcon />
                </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobile && open && (
          <Drawer
            anchor="right"
            open={open}
            onClose={close}
            PaperProps={{
              sx: {
                width: "80vw",
                maxWidth: 360,
                background: COLORS.bg,
              },
            }}
          >
            <Box p={3} display="flex" justifyContent="space-between">
              <Typography fontWeight={800} color={COLORS.text}>
                Menu
                  </Typography>
              <IconButton onClick={close} sx={{ color: COLORS.text }}>
                  <CloseIcon />
                </IconButton>
            </Box>

            <Divider />

            <List>
              {NAV_LINKS.map((n) => (
                <ListItem key={n.id} disablePadding>
                    <ListItemButton
                      href={`#${n.id}`}
                      onClick={close}
                      selected={activeLink === n.id}
                      sx={{
                      py: 2,
                        "&.Mui-selected": {
                        background: "transparent",
                        color: COLORS.accent,
                        borderLeft: `4px solid ${COLORS.primary}`,
                        },
                      }}
                    >
                      <ListItemText
                        primary={n.label}
                        primaryTypographyProps={{
                        fontWeight: 600,
                        color:
                          activeLink === n.id
                            ? COLORS.accent
                            : COLORS.text,
                          }}
                        />
                    </ListItemButton>
                  </ListItem>
              ))}
            </List>

            <Box p={3}>
                <Button
                fullWidth
                  href="#contact"
                  variant="contained"
                  onClick={close}
                  sx={{
                  bgcolor: COLORS.primary,
                  color: COLORS.text,
                  fontWeight: 700,
                  textTransform: "none",
                    py: 1.5,
                    "&:hover": { 
                    bgcolor: COLORS.accent,
                    },
                  }}
              >
                Contact Us
                </Button>
            </Box>
          </Drawer>
        )}
      </AnimatePresence>
    </>
  );
}
