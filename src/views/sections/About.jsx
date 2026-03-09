import React from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  Stack,
} from "@mui/material";
import { motion } from "framer-motion";

import RecyclingIcon from "@mui/icons-material/Recycling";
import PublicIcon from "@mui/icons-material/Public";
import VerifiedIcon from "@mui/icons-material/Verified";
import FavoriteIcon from "@mui/icons-material/Favorite";

/* =======================
   COLOR SYSTEM
======================= */
const COLORS = {
  bg: "#1F1F1F",
  surface: "#262626",
  border: "#2E7D32",
  primary: "#2E7D32",
  accent: "#FF9800",
  text: "#FAFAFA",
  muted: "#BDBDBD",
};

/* =======================
   DATA WITH IMAGES
======================= */
const STORY = [
  {
    title: "Purpose",
    text:
      "We exist to move the world closer to the cleanest environment possible — every day, every decision, every step.",
    icon: <RecyclingIcon sx={{ fontSize: 36 }} />,
    color: COLORS.primary,
    image: "/images/purpose.jpeg",
  },
  {
    title: "Vision",
    text:
      "We envision a world where all people are empowered to make sustainable decisions by enabling informed and responsible choices at every level of society.",
    icon: <PublicIcon sx={{ fontSize: 36 }} />,
    color: "#4FC3F7",
    image: "/images/vision.jpeg",
  },
  {
    title: "Goal",
    text:
      "Not a single piece of plastic ever touches the ground. This is how we measure our impact and hold ourselves accountable to our vision.",
    icon: <VerifiedIcon sx={{ fontSize: 36 }} />,
    color: COLORS.accent,
    image: "/images/goal.jpeg",
  },
  {
    title: "The Heart of the Project",
    text:
      "Inspired by the resilience of street families and informal waste pickers in Nakuru, we move them into structured roles that strengthen livelihoods and our economy.",
    icon: <FavoriteIcon sx={{ fontSize: 36 }} />,
    color: "#A1887F",
    image: "/images/heart.jpeg",
  },
];

/* =======================
   CARD WITH IMAGE
======================= */
function StoryCard({ title, text, icon, color, image, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.6, delay: delay * 0.15 }}
      viewport={{ once: true }}
      style={{ height: "100%" }}
    >
      <Paper
        elevation={0}
        sx={{
          height: 420,
          borderRadius: 4,
          overflow: "hidden",
          position: "relative",
          border: `1px solid ${COLORS.border}`,
        }}
      >
        {/* Background Image */}
        <motion.img
          src={image}
          alt={title}
          initial={{ scale: 1.1 }}
          whileHover={{ scale: 1.2 }}
          transition={{ duration: 0.8 }}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Dark Overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.3))",
          }}
        />

        {/* Content */}
        <Stack
          spacing={2}
          sx={{
            position: "relative",
            p: 4,
            height: "100%",
            justifyContent: "flex-end",
          }}
        >
          <Box
            sx={{
              width: 55,
              height: 55,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: `${color}33`,
              color,
            }}
          >
            {icon}
          </Box>

          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ color: COLORS.text }}
          >
            {title}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: "#E0E0E0",
              lineHeight: 1.6,
            }}
          >
            {text}
          </Typography>
        </Stack>
      </Paper>
    </motion.div>
  );
}

/* =======================
   MAIN SECTION
======================= */
export default function PurposeVisionSection() {
  return (
    <Box
      component="section"
      py={{ xs: 8, md: 12 }}
      sx={{
        backgroundColor: COLORS.bg,
      }}
    >
      <Container maxWidth="lg">

        {/* Header */}
        <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
          <Typography
            variant="overline"
            sx={{
              color: COLORS.primary,
              letterSpacing: "0.12em",
              fontWeight: 600,
            }}
          >
            OUR FOUNDATION
          </Typography>

          <Typography
            variant="h2"
            fontWeight={800}
            sx={{
              color: COLORS.text,
              fontSize: { xs: "2rem", md: "3rem" },
              mt: 1,
              mb: 2,
            }}
          >
            Purpose, Vision & Impact
          </Typography>

          <Typography
            variant="h6"
            sx={{
              color: COLORS.muted,
              maxWidth: 720,
              mx: "auto",
              lineHeight: 1.7,
            }}
          >
            Our mission is rooted in environmental responsibility,
            community empowerment, and sustainable innovation.
          </Typography>
        </Box>

        {/* GRID */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
            },
            gap: { xs: 4, md: 6 },
          }}
        >
          {STORY.map((item, index) => (
            <StoryCard key={index} {...item} delay={index} />
          ))}
        </Box>

      </Container>
    </Box>
  );
}