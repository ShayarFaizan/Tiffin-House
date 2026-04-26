"use client";

import { useSidebar } from "@/context/SidebarContext";
import Sidebar from "./Sidebar";

export default function SidebarWrapper() {
  const { isOpen, closeSidebar } = useSidebar();
  
  return <Sidebar isOpen={isOpen} onClose={closeSidebar} />;
}
