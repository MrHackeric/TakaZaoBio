import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  Stack,
  Container,
  Chip,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import RecycleIcon from "@mui/icons-material/Recycling";
import NatureIcon from "@mui/icons-material/Nature";
import VerifiedIcon from "@mui/icons-material/Verified";
import BlurOnIcon from "@mui/icons-material/BlurOn";

/* =======================
   COLOR SYSTEM (REFINED)
======================= */
const COLORS = {
  recycle: "#2E7D32",
  gold: "#FFB74D",
  earth: "#6D4C41",
  soil: "#1B1B1B",
  surface: "#242424",
  white: "#FAFAFA",
  muted: "rgba(255,255,255,0.75)",
  plastic: "#4FC3F7",
};

const rgba = (hex, a = 1) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${a})`;
};

/* =======================
   PRODUCT DATA
======================= */
const PRODUCTS = [
  // {
  //   id: "bioplastic-film",
  //   title: "Bioplastic Film",
  //   desc: "Crop-protective film engineered to shield harvests while restoring soil health—no toxins, no long-term residue.",
  //   image: "/images/Image1.jpeg",
  //   icon: <RecycleIcon />,
  //   color: COLORS.plastic,
  //   features: [
  //     "Agricultural-Grade Strength",
  //     "UV & Weather Resistant",
  //     "100% Recycled Plastic",
  //   ],
  // },
  // {
  //   id: "bioplastic-cup",
  //   title: "Bioplastic Cup",
  //   desc: "Lightweight yet durable cups crafted from rice husks—safe for daily use and naturally earth-friendly.",
  //   image: "/images/Image2.jpeg",
  //   icon: <NatureIcon />,
  //   color: COLORS.recycle,
  //   features: [
  //     "Food-Safe & Non-Toxic",
  //     "High Impact Resistance",
  //     "Rice Husk Bio-Composite",
  //   ],
  // },

  /* ===== Vase #1 ===== */
  // {
  //   id: "eco-vase-indoor",
  //   title: "Eco Vase",
  //   desc: "Elegant indoor vases crafted from recycled plastic and agricultural waste—designed to elevate spaces while closing the loop on waste.",
  //   image: "/images/Image3.jpeg",
  //   icon: <VerifiedIcon />,
  //   color: COLORS.gold,
  //   features: [
  //     "Recycled Plastic & Bio-Fiber Blend",
  //     "Smooth Matte Finish",
  //     "Crack & Moisture Resistant",
  //     "Modern Minimalist Design",
  //   ],
  // },

  /* ===== Vase #2 ===== */
  //   {
  //   id: "eco-vase-outdoor",
  //   title: "Eco Vase",
  //   desc: "Weather-ready vases engineered for gardens, balconies, and public spaces—strong, stable, and built to endure harsh outdoor conditions.",
  //   image: "/images/Image4.jpeg",
  //   icon: <RecycleIcon />,
  //   color: COLORS.recycle,
  //   features: [
  //     "UV & Rain Resistant",
  //     "Heavy-Duty Composite Build",
  //     "Tip-Over Resistant Base",
  //     "Zero Maintenance Required",
  //   ],
  // },

    {
    id: "pavement-blocks",
    title: "Pavement Blocks",
    desc: "High-strength pavement blocks manufactured from recycled plastic—outperforming traditional concrete while cutting carbon emissions.",
    image: "/images/Image5.jpeg",
    icon: <VerifiedIcon />,
    color: COLORS.earth,
    features: [
      "Stronger Than Cement",
      "Precision Interlocking Design",
      "Fast Installation",
      "Low Carbon Footprint",
    ],
  },
];


/* =======================
   BLURRED IMAGE
======================= */
const BlurredImage = ({ src, alt }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio: "4 / 3",
        overflow: "hidden",
        backgroundColor: COLORS.surface,
      }}
    >
      {!loaded && (
        <Box
          sx={{
                position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(135deg, ${rgba(
              COLORS.recycle,
              0.15
            )}, ${rgba(COLORS.gold, 0.1)})`,
          }}
        >
          <BlurOnIcon sx={{ color: "rgba(255,255,255,0.15)", fontSize: 48 }} />
        </Box>
      )}

                <Box
                  component="img"
        src={src}
        alt={alt}
                  loading="lazy"
        onLoad={() => setLoaded(true)}
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
          transition: "opacity 0.4s ease, transform 0.6s ease",
          opacity: loaded ? 1 : 0,
          transform: loaded ? "scale(1)" : "scale(1.05)",
                    "&:hover": { transform: "scale(1.08)" },
                  }}
                />
    </Box>
  );
};

/* =======================
   PRODUCT CARD
======================= */
const ProductCard = ({ product, index }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      whileHover={{ y: -10 }}
      style={{ height: "100%" }}
    >
      <Box
      sx={{
      height: "100%",
      display: "flex",
      flexDirection: "column",
      borderRadius: 3,
      overflow: "hidden",
      backgroundColor: COLORS.surface,
      border: `1px solid ${rgba(product.color, 0.25)}`,
      transition: "all 0.3s ease",
      "&:hover": {
        boxShadow: `0 18px 40px ${rgba(product.color, 0.25)}`,
        },
      }}
      >
        <BlurredImage src={product.image} alt={product.title} />

        <Box sx={{ p: 3, flex: 1 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
            <Box
                  sx={{
                width: 40,
                height: 40,
                borderRadius: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: rgba(product.color, 0.15),
              }}
            >
              {React.cloneElement(product.icon, {
                sx: { color: product.color, fontSize: isMobile ? 20 : 22 },
              })}
            </Box>

                  <Typography
              sx={{
                color: COLORS.white,
                fontWeight: 700,
                fontSize: "1.05rem",
              }}
                  >
              {product.title}
                  </Typography>
          </Stack>

                  <Typography
            sx={{
              color: COLORS.muted,
              fontSize: "0.95rem",
              lineHeight: 1.6,
              mb: 3,
            }}
                  >
            {product.desc}
                  </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
            {product.features.map((f, i) => (
              <Chip
                key={i}
                label={f}
                size="small"
                sx={{
                  background: rgba(product.color, 0.15),
                  color: product.color,
                  fontWeight: 600,
                  fontSize: "0.7rem",
                  border: `1px solid ${rgba(product.color, 0.25)}`,
                }}
              />
            ))}
          </Stack>
        </Box>
      </Box>
    </motion.div>
  );
};

/* =======================
   MAIN COMPONENT
======================= */
export default function OurProducts() {
  return (
                <Box
      component="section"
                  sx={{
        py: { xs: 8, md: 12 },
        background: `linear-gradient(180deg, ${COLORS.soil}, ${COLORS.earth})`,
      }}
    >
      <Container maxWidth="xl">
        {/* HEADER */}
        <Stack spacing={3} alignItems="center" textAlign="center" mb={8}>
          <Chip
            icon={<RecycleIcon />}
            label="Circular Economy Products"
            sx={{
              background: rgba(COLORS.recycle, 0.2),
              color: COLORS.recycle,
              fontWeight: 700,
              border: `1px solid ${rgba(COLORS.recycle, 0.35)}`,
                  }}
          />

          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              color: COLORS.white,
              fontSize: { xs: "2.2rem", md: "3.2rem" },
            }}
          >
            Transforming Waste into{" "}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(135deg, ${COLORS.gold}, ${COLORS.recycle})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Valuable Products
            </Box>
          </Typography>

          <Typography
            sx={{
              maxWidth: 720,
              color: COLORS.muted,
              fontSize: "1.05rem",
              lineHeight: 1.8,
            }}
          >
            Sustainable construction and industrial products engineered from
            plastic and agricultural waste — durable, scalable, and impactful.
          </Typography>
        </Stack>

        {/* GRID: 3 THEN 2 */}
                  <Box
                    sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
            },
            gap: 3,
          }}
        >
          {PRODUCTS.map((product, index) => (
            <Box
              key={product.id}
              sx={{
                gridColumn:
                  index >= 3
                    ? { md: "span 3 / span 3" }
                    : "auto",
                display: "grid",
                gridTemplateColumns:
                  index >= 3 ? { md: "repeat(2, 1fr)" } : "none",
                gap: index === 3 ? 3 : 0,
                    }}
                  >
              {index < 3 && (
                <ProductCard product={product} index={index} />
              )}

              {index === 3 && (
                <>
                  <ProductCard product={PRODUCTS[3]} index={3} />
                  <ProductCard product={PRODUCTS[4]} index={4} />
                </>
              )}
              </Box>
          ))}
      </Box>
      </Container>
    </Box>
  );
}
