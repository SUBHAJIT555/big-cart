import React from "react";
import { KineticTextLoader } from "@/components/ui/kinetic-text-loader";

const PreLoader = () => {
  return (
    <div className="fixed inset-0 z-[999999] flex h-screen w-screen items-center justify-center bg-[#0c0e14]">
      <KineticTextLoader text="Loading" />
    </div>
  );
};

export default PreLoader;
