import { ImageResponse } from "next/og"

export const alt = "AI Diet Calculator: free calorie, macro and protein calculators"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0F1B2A",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#4FD1D0" }}>
          FREE CALCULATORS
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, marginTop: 24 }}>
          AI Diet Calculator
        </div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 28, color: "#C9D6DF" }}>
          Calories, macros, protein, BMI and BMR in seconds
        </div>
      </div>
    ),
    { ...size }
  )
}
