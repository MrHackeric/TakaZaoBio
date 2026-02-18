import React from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Stack,
  Chip,
  Divider,
  Button,
  Link as MuiLink,
  Container,
} from "@mui/material";
import RecycleIcon from "@mui/icons-material/Recycling";
import NatureIcon from "@mui/icons-material/Nature";
import EmailIcon from "@mui/icons-material/Email";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import BusinessIcon from "@mui/icons-material/Business";
import GitHubIcon from "@mui/icons-material/GitHub";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { motion } from "framer-motion";
import { BRAND, NAV_LINKS } from "../../models/siteModel";

const COLORS = {
  bg: "#1F1F1F",
  surface: "#262626",
  border: "#2E7D32",
  primary: "#2E7D32",
  accent: "#FF9800",
  text: "#FAFAFA",
  muted: "#BDBDBD",
};

export default function Footer() {
  const logoSrc = "/images/TakaZaoBio.png";

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: COLORS.bg,
        py: { xs: 6, md: 8 },
        borderTop: `1px solid ${COLORS.border}`,
      }}
    >
      <Container maxWidth="xl">
        <Paper
          elevation={0}
              sx={{
            p: { xs: 3, md: 4 },
            backgroundColor: COLORS.surface,
            borderRadius: 3,
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <Grid container spacing={4}>
            {/* Brand */}
            <Grid item xs={12} md={4}>
              <Stack spacing={2} alignItems={{ xs: "center", md: "flex-start" }}>
                <Box
                  component={motion.img}
                  whileHover={{ scale: 1.05 }}
                  src={logoSrc}
                  alt={BRAND.name}
                  sx={{ width: 64, height: 64 }}
                />
                <Typography fontWeight={800} color={COLORS.text}>
                    {BRAND.name}
                  </Typography>
                <Typography color={COLORS.muted} fontSize="0.9rem">
                  Turning waste into valuable yield through circular innovation.
                  </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap">
                  {["Plastic Recycling", "Farm Waste", "Community Jobs"].map(
                    (item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        icon={<NatureIcon />}
                        sx={{
                          bgcolor: "transparent",
                          border: `1px solid ${COLORS.primary}`,
                          color: COLORS.primary,
                          "& .MuiChip-icon": { color: COLORS.primary },
                        }}
                      />
                    )
                  )}
                </Stack>
              </Stack>
            </Grid>

            {/* Links */}
            <Grid item xs={12} md={4}>
              <Typography
                fontWeight={700}
                color={COLORS.text}
                mb={2}
                display="flex"
                alignItems="center"
                gap={1}
              >
                <RecycleIcon color="success" /> Quick Links
              </Typography>

              <Stack spacing={1}>
                {NAV_LINKS.map((n) => (
                  <Button
                    key={n.id}
                    href={`#${n.id}`}
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      color: COLORS.muted,
                      justifyContent: "flex-start",
                      px: 0,
                      "&:hover": {
                        color: COLORS.accent,
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    {n.label}
                  </Button>
                ))}
              </Stack>
            </Grid>

            {/* Contact */}
            <Grid item xs={12} md={4}>
              <Typography
                fontWeight={700}
                color={COLORS.text}
                mb={2}
                display="flex"
                alignItems="center"
                gap={1}
              >
                <BusinessIcon sx={{ color: COLORS.accent }} /> Contact
              </Typography>

              <Stack spacing={2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <EmailIcon sx={{ color: COLORS.primary }} />
                  <MuiLink
                  href={`mailto:${BRAND.email}`}
                    sx={{ color: COLORS.text }}
                  >
                    {BRAND.email}
                  </MuiLink>
              </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <LocalPhoneIcon sx={{ color: COLORS.accent }} />
                  <MuiLink
                    href={`tel:${BRAND.phone}`}
                    sx={{ color: COLORS.text }}
                >
                    {BRAND.phone}
                  </MuiLink>
                </Stack>

                <Stack direction="row" spacing={1} alignItems="center">
                  <LocationOnIcon sx={{ color: COLORS.primary }} />
                  <Typography color={COLORS.text}>
                    {BRAND.location || "Nakuru, Kenya"}
                  </Typography>
                </Stack>
              </Stack>
            </Grid>

            {/* Bottom */}
            <Grid item xs={12}>
              <Divider sx={{ borderColor: COLORS.border, my: 3 }} />

              <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems="center"
                spacing={2}
              >
                <Typography color={COLORS.muted} fontSize="0.85rem">
                  © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
                </Typography>

                <Stack direction="row" spacing={1.5}>
                  <Chip
                    icon={<CheckCircleIcon />}
                    label="100% Recycled"
                    sx={{
                      bgcolor: "transparent",
                      border: `1px solid ${COLORS.primary}`,
                      color: COLORS.primary,
                    }}
                  />
                  <Chip
                    icon={<RecycleIcon />}
                    label="Community Impact"
                    sx={{
                      bgcolor: "transparent",
                      border: `1px solid ${COLORS.accent}`,
                      color: COLORS.accent,
                    }}
                  />
                </Stack>
              </Stack>

              {/* Designer Credit */}
              <Box mt={3} textAlign="center">
                  <MuiLink
                    href="https://github.com/MrHackeric"
                    target="_blank"
                    rel="noopener noreferrer"
                  sx={{
                    color: COLORS.muted,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    fontSize: "0.8rem",
                    "&:hover": { color: COLORS.accent },
                  }}
                >
                  <GitHubIcon fontSize="small" />
                  Designed by <strong>MrHackeric</strong>
                  </MuiLink>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>
    </Box>
  );
}
