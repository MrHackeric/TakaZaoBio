import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Chip,
  Grid,
  Container,
  Paper,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import RecycleIcon from "@mui/icons-material/Recycling";
import NatureIcon from "@mui/icons-material/Nature";
import GroupsIcon from "@mui/icons-material/Groups";
import VerifiedIcon from "@mui/icons-material/Verified";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

/* =====================
   COLOR SYSTEM
===================== */
const COLORS = {
  bg: "#1F1F1F",
  surface: "#262626",
  border: "#2E7D32",
  primary: "#2E7D32",
  accent: "#FF9800",
  text: "#FAFAFA",
  muted: "#BDBDBD",
};

/* =====================
   BACKGROUND SLIDER
===================== */
const BG_IMAGES = [
  "/images/Image1.jpeg",
  "/images/Image2.jpeg",
  "/images/Image3.jpeg",
];

/* =====================
   COUNT UP HOOK
===================== */
const useCountUp = (target, duration = 1600) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = null;

    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      setValue(Math.floor(eased * target));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return value;
};

/* =====================
   BADGE
===================== */
const Badge = ({ text, icon }) => (
  <Chip
    icon={icon}
    label={text}
    sx={{
      bgcolor: COLORS.surface,
      color: COLORS.text,
      border: `1px solid ${COLORS.border}`,
      fontWeight: 600,
      px: 2,
      py: 1,
      "& .MuiChip-icon": { color: COLORS.primary },
    }}
    component={motion.div}
    whileHover={{ y: -3 }}
  />
);

/* =====================
   STAT CARD (COUNTING)
===================== */
const StatCard = ({ value, suffix = "", label, description }) => {
  const count = useCountUp(value);

  return (
    <Paper
      component={motion.div}
      whileHover={{ y: -6 }}
      sx={{
        p: 3,
        height: "100%",
        borderRadius: 3,
        background: COLORS.surface,
        border: `1px solid ${COLORS.border}`,
      }}
    >
      <Typography variant="h4" fontWeight={900} color={COLORS.primary} mb={1}>
        {count}
        {suffix}
      </Typography>
      <Typography fontWeight={700} color={COLORS.text} mb={0.5}>
        {label}
      </Typography>
      <Typography color={COLORS.muted} fontSize="0.9rem">
        {description}
      </Typography>
    </Paper>
  );
};

/* =====================
   HERO SECTION
===================== */
export default function Hero() {
  const [index, setIndex] = useState(0);

  /* Background slider */
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % BG_IMAGES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  /* Smooth scroll snap */
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <Box
      id="home"
      sx={{
        height: "100vh",
        scrollSnapAlign: "start",
        position: "relative",
        overflow: "hidden",
        background: COLORS.bg,
      }}
    >
      {/* ===== BACKGROUND SLIDER ===== */}
      <AnimatePresence>
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.35 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${BG_IMAGES[index]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(6px)",
            transform: "scale(1.08)",
          }}
        />
      </AnimatePresence>

      {/* Overlay */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.55)",
        }}
      />

      {/* ===== CONTENT ===== */}
      <Container
        maxWidth="xl"
        sx={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          alignItems: "center",
        }}
      >
        <Box width="100%">
          {/* Intro */}
                <Chip
            label="TakaZao Bio Limited • Waste to Wealth"
                  sx={{
              mb: 4,
              bgcolor: COLORS.surface,
              color: COLORS.primary,
              border: `1px solid ${COLORS.border}`,
                    fontWeight: 700,
                  }}
                />

              {/* Heading */}
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 900,
                    lineHeight: 1.1,
              color: COLORS.text,
              fontSize: { xs: "2.4rem", sm: "3.6rem", md: "4.5rem" },
                    mb: 3,
                  }}
                >
            Transforming{" "}
            <Box component="span" color={COLORS.accent}>
              Waste
                  </Box>{" "}
            into{" "}
            <Box component="span" color={COLORS.primary}>
              Value
            </Box>
                </Typography>

              {/* Description */}
                <Typography
                  sx={{
              maxWidth: 760,
              fontSize: "1.15rem",
              lineHeight: 1.8,
              color: COLORS.muted,
              mb: 6,
                  }}
                >
            <strong style={{ color: COLORS.primary }}>
              “Taka” (Waste) + “Zao” (Yield)
            </strong>{" "}
            defines our mission. We convert plastic and agricultural waste into
            high-quality products while empowering communities through a
            circular economy.
                </Typography>

              {/* Badges */}
          <Stack direction="row" flexWrap="wrap" gap={2} mb={8}>
            <Badge text="Circular Economy" icon={<RecycleIcon />} />
            <Badge text="Climate Action" icon={<NatureIcon />} />
            <Badge text="Community Empowerment" icon={<GroupsIcon />} />
            <Badge text="Quality Certified" icon={<VerifiedIcon />} />
          </Stack>

          {/* Stats (Animated Count) */}
          <Grid container spacing={3} mb={8}>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                value={100}
                suffix="%"
                label="Bold Commitment"
                description="Zero plastic touching the ground"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                value={100}
                suffix="%"
                label="Waste Reuse"
                description="Plastic & farm waste transformed"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                value={500}
                suffix="+"
                label="People Impacted"
                description="Dignified jobs & livelihoods"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <StatCard
                value={15}
                suffix=" yrs"
                label="Long-Term Vision"
                description="Fully circular future"
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
