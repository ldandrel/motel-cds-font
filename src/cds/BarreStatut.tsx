import Box from "@mui/material/Box";

// fausse heure : les minutes = numéro de canal (canal 3 → 9:03)
export default function BarreStatut({ canal }: { canal: number }) {
  return (
    <Box
      sx={{
        position: "relative",
        flex: "none",
        height: 22,
        mt: "calc(env(safe-area-inset-top) + 12px)",
        px: "30px",
        display: "flex",
        alignItems: "center",
        color: "#f2ede2",
        font: "600 15px/1 -apple-system, 'SF Pro Text', system-ui, sans-serif",
        letterSpacing: "-.01em",
        fontVariantNumeric: "tabular-nums",
      }}
    >
      9:{String(canal).padStart(2, "0")}
    </Box>
  );
}
