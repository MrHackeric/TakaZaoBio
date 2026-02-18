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
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";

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
   DATA
======================= */
const STORY = [
  {
    title: "Our Purpose",
    text:
      "To build a circular economy where waste transforms into valuable raw materials, creating sustainable value chains that benefit both planet and people.",
    icon: <RecyclingIcon sx={{ fontSize: { xs: 32, md: 40 } }} />,
    color: COLORS.primary,
  },
  {
    title: "Global Vision",
    text:
      "A future where sustainable choices are intuitive, accessible, and standard practice for individuals and businesses worldwide.",
    icon: <PublicIcon sx={{ fontSize: { xs: 32, md: 40 } }} />,
    color: "#4FC3F7",
  },
  {
    title: "Our Commitment",
    text:
      "Zero plastic leakage into our environment through innovative collection, processing, and redistribution systems.",
    icon: <VerifiedIcon sx={{ fontSize: { xs: 32, md: 40 } }} />,
    color: COLORS.accent,
  },
  {
    title: "Community Impact",
    text:
      "Transforming informal waste work into dignified, secure livelihoods with fair wages and social protection.",
    icon: <PeopleAltIcon sx={{ fontSize: { xs: 32, md: 40 } }} />,
    color: "#A1887F",
  },
];

/* =======================
   CARD
======================= */
function StoryCard({ title, text, icon, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      viewport={{ once: true }}
      style={{ height: "100%" }}
    >
      <Paper
        elevation={0}
          sx={{
          height: "100%",
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          backgroundColor: COLORS.surface,
          border: `1px solid ${COLORS.border}`,
          position: "relative",
          overflow: "hidden",
          transition: "all 0.3s ease",

          "&:hover": {
            borderColor: color,
            boxShadow: `0 12px 28px -10px ${color}55`,
          },

          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: `linear-gradient(90deg, ${color}, transparent)`,
          },
        }}
      >
        <Stack spacing={3} height="100%">
                  <Box
                    sx={{
              width: 60,
              height: 60,
                      borderRadius: 3,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
              backgroundColor: `${color}22`,
              color,
                    }}
                  >
            {icon}
                  </Box>

                    <Typography
                      variant="h5"
            fontWeight={700}
            sx={{
              color: COLORS.text,
              letterSpacing: "-0.02em",
              fontSize: { xs: "1.25rem", md: "1.5rem" },
            }}
                    >
            {title}
                    </Typography>

          <Typography
            variant="body1"
            sx={{
              color: COLORS.muted,
              lineHeight: 1.7,
              fontSize: { xs: "0.95rem", md: "1rem" },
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
   SECTION
======================= */
export default function PurposeVisionSection() {
  return (
              <Box
      component="section"
      py={{ xs: 8, md: 12 }}
                sx={{
        backgroundColor: COLORS.bg,
                  position: "relative",
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box textAlign="center" mb={{ xs: 6, md: 8 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
              >
            <Typography
              variant="overline"
                  sx={{
                color: COLORS.primary,
                letterSpacing: "0.12em",
                fontWeight: 600,
              }}
            >
              OUR MISSION
            </Typography>

            <Typography
              variant="h2"
              fontWeight={800}
                  sx={{
                color: COLORS.text,
                letterSpacing: "-0.02em",
                fontSize: { xs: "2rem", md: "3rem" },
                mt: 1,
                mb: 2,
                  }}
                >
              Building a Circular Future
            </Typography>

                  <Typography
                    variant="h6"
                sx={{
                color: COLORS.muted,
                maxWidth: 720,
                mx: "auto",
                lineHeight: 1.7,
                fontWeight: 400,
              }}
                >
              We reimagine waste management through innovation, collaboration,
              and sustainable systems that create lasting environmental and
              social impact.
                      </Typography>
          </motion.div>
              </Box>

        {/* 2x2 Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
            },
            gap: { xs: 3, md: 5 },
            maxWidth: 1200,
            mx: "auto",
          }}
        >
          {STORY.map((item, index) => (
            <StoryCard key={index} {...item} delay={index} />
          ))}
        </Box>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Box
            sx={{
              mt: { xs: 6, md: 10 },
              pt: { xs: 4, md: 6 },
              borderTop: `1px solid ${COLORS.border}`,
              textAlign: "center",
            }}
          >
            <Typography
              variant="body2"
            sx={{
                color: COLORS.muted,
                maxWidth: 600,
                mx: "auto",
                fontStyle: "italic",
              }}
            >
              Over 15,000 tons of plastic diverted from landfills while creating
              dignified livelihoods across multiple communities.
            </Typography>
      </Box>
        </motion.div>
      </Container>
    </Box>
  );
}
