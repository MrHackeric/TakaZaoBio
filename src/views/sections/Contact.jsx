// src/views/components/Contact.jsx
import { useState } from "react";
import {
  Box,
  Container,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
  Chip,
  Snackbar,
  Alert,
  IconButton,
  alpha,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

import RecycleIcon from "@mui/icons-material/Recycling";
import EmailIcon from "@mui/icons-material/Email";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import BusinessIcon from "@mui/icons-material/Business";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";

import { BRAND } from "../../models/siteModel";

/* =======================
   COLOR SYSTEM (DARK)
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
const CONTACT_REASONS = [
  "Product Inquiry",
  "Partnership Opportunity",
  "Investment Interest",
  "Bulk Orders",
  "Waste Collection Services",
  "Media & Press",
  "Careers",
  "Other",
];

/* =======================
   ANIMATION
======================= */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* =======================
   COMPONENTS
======================= */
function ReasonChip({ label, active, onClick }) {
  return (
    <Chip
      label={label}
      onClick={onClick}
      sx={{
        px: 2,
        py: 2,
        borderRadius: 2,
        fontWeight: 500,
        color: active ? COLORS.primary : COLORS.muted,
        border: `1px solid ${active ? COLORS.primary : "transparent"}`,
        background: active
          ? alpha(COLORS.primary, 0.15)
          : alpha(COLORS.surface, 0.8),
        "&:hover": {
          background: alpha(COLORS.primary, 0.2),
        },
      }}
    />
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <Stack direction="row" spacing={2} alignItems="flex-start">
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: alpha(COLORS.primary, 0.15),
          color: COLORS.primary,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography fontSize="0.75rem" color={COLORS.muted} fontWeight={600}>
          {label}
        </Typography>
        <Typography color={COLORS.text} fontWeight={500}>
          {value}
        </Typography>
      </Box>
    </Stack>
  );
}

/* =======================
   MAIN
======================= */
export default function Contact() {
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [toast, setToast] = useState({ open: false, type: "success", msg: "" });
  const [status, setStatus] = useState("idle");

  const message = `Hello ${BRAND.name},
My name is ${name || "a visitor"}.
I'm reaching out regarding: ${reason || "General Inquiry"}.`;

  const notify = (type, msg) => {
    setToast({ open: true, type, msg });
    setStatus(type);
  };

  const openWhatsApp = () => {
    if (!name || !reason)
      return notify("error", "Please enter your name and select a reason.");
    window.open(
      `https://wa.me/${String(BRAND.phone).replace(/\D/g, "")}?text=${encodeURIComponent(
        message
      )}`,
      "_blank"
    );
    notify("success", "Opening WhatsApp…");
  };

  const openEmail = () => {
    if (!name || !reason)
      return notify("error", "Please enter your name and select a reason.");
    window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      reason
    )}&body=${encodeURIComponent(message)}`;
    notify("success", "Opening email client…");
  };

  return (
    <Box
      component="section"
      py={{ xs: 8, md: 12 }}
      sx={{ background: COLORS.bg }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible">
          <Stack spacing={3} alignItems="center" textAlign="center" mb={8}>
            <Chip
              icon={<RecycleIcon />}
              label="Contact Us"
              sx={{
                color: COLORS.primary,
                background: alpha(COLORS.primary, 0.15),
                fontWeight: 600,
              }}
            />

          <Typography
              variant="h2"
              fontWeight={800}
            sx={{
                color: COLORS.text,
                fontSize: { xs: "2.2rem", md: "3rem" },
              }}
            >
              Let’s Build a{" "}
              <Box component="span" sx={{ color: COLORS.primary }}>
                Sustainable Future
              </Box>
          </Typography>

            <Typography
              color={COLORS.muted}
              maxWidth={680}
              fontSize={{ xs: "1rem", md: "1.15rem" }}
            >
              Reach out for partnerships, products, or sustainable waste
              solutions. Our team is ready to collaborate.
          </Typography>
          </Stack>
        </motion.div>

        {/* Content */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
            gap: 6,
          }}
            >
          {/* Form */}
              <Paper
                sx={{
              p: 4,
              borderRadius: 4,
              background: COLORS.surface,
              border: `1px solid ${alpha(COLORS.primary, 0.3)}`,
                }}
              >
            <Stack spacing={4}>
                  <TextField
                label="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                fullWidth
                InputLabelProps={{ style: { color: COLORS.muted } }}
                    InputProps={{
                  style: {
                    color: COLORS.text,
                    background: COLORS.bg,
                      },
                    }}
                  />

                  <Box>
                <Typography
                  color={COLORS.text}
                  fontWeight={600}
                  mb={2}
                >
                  Reason for Contact
                </Typography>
                <Stack direction="row" flexWrap="wrap" gap={1.5}>
                  {CONTACT_REASONS.map((r) => (
                    <ReasonChip
                      key={r}
                      label={r}
                      active={reason === r}
                      onClick={() => setReason(r)}
                    />
                      ))}
                    </Stack>
                  </Box>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button
                  fullWidth
                  startIcon={<WhatsAppIcon />}
                      onClick={openWhatsApp}
                      sx={{
                    bgcolor: COLORS.primary,
                    color: COLORS.text,
                    fontWeight: 700,
                    "&:hover": { bgcolor: "#256628" },
                      }}
                    >
                  WhatsApp
                    </Button>
                    <Button
                  fullWidth
                      variant="outlined"
                      startIcon={<EmailIcon />}
                  onClick={openEmail}
                      sx={{
                    color: COLORS.accent,
                    borderColor: COLORS.accent,
                    "&:hover": {
                      background: alpha(COLORS.accent, 0.1),
                    },
                      }}
                    >
                  Email
                    </Button>
              </Stack>

              <AnimatePresence>
                {status !== "idle" && (
                  <Stack direction="row" spacing={1} alignItems="center">
                    {status === "success" ? (
                      <CheckCircleIcon sx={{ color: COLORS.primary }} />
                    ) : (
                      <ErrorIcon sx={{ color: COLORS.accent }} />
                    )}
                    <Typography color={COLORS.muted}>
                      {toast.msg}
                    </Typography>
                  </Stack>
                )}
              </AnimatePresence>
                </Stack>
              </Paper>

          {/* Info */}
              <Paper
                sx={{
              p: 4,
              borderRadius: 4,
              background: COLORS.surface,
              border: `1px solid ${alpha(COLORS.primary, 0.3)}`,
            }}
          >
            <Stack spacing={4}>
              <Typography
                variant="h5"
                fontWeight={700}
                color={COLORS.text}
              >
                Contact Information
                </Typography>

              <InfoRow
                icon={<EmailIcon />}
                label="Email"
                value={BRAND.email}
                  />
              <InfoRow
                icon={<LocalPhoneIcon />}
                label="Phone"
                value={BRAND.phone}
                  />
              <InfoRow
                icon={<LocationOnIcon />}
                label="Location"
                value="Nakuru, Kenya"
              />
              <InfoRow
                icon={<BusinessIcon />}
                label="Company"
                value={BRAND.name}
              />
                  </Stack>
              </Paper>
        </Box>
      </Container>

      <Snackbar
        open={toast.open}
        autoHideDuration={4000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
      >
        <Alert severity={toast.type}>{toast.msg}</Alert>
      </Snackbar>
    </Box>
  );
}
