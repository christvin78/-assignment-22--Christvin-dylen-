"use client";

import { Button } from "antd";

export default function Home() {
  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        flexDirection: "column",
        gap: "20px",
      }}
    >
      <h1 style={{ fontSize: 40, margin: 0 }}>Welcome to the Assignment</h1>

      <p style={{ fontSize: 18, color: "#555", margin: 0 }}>
        Click the button below to view the Students & Posts page.
      </p>

      <Button
        type="primary"
        size="large"
        style={{ paddingInline: 30, paddingBlock: 10 }}
        href="/students"
      >
        Go to Students Page
      </Button>
    </div>
  );
}
