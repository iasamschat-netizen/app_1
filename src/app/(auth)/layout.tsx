"use client";

import React from "react";
import { useAdminMenuStore } from "@/store/adminMenuStore";
import Navbar from "@/components/Navbar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { selectedMenu } = useAdminMenuStore();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start" }}>
        <h2 style={{ margin: "32px 0 24px 0" }}>{selectedMenu}</h2>
        <div style={{ width: "100%", maxWidth: "80%" }}>
          {children}
        </div>
      </div>
      <footer style={{ textAlign: "center", padding: "16px 0", color: "#888", fontSize: 14 }}>
        © {new Date().getFullYear()} Pocket Jurídico. Todos os direitos reservados.
      </footer>
    </div>
  );
}
