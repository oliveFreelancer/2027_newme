"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { designRegistry, designNames } from "@/components/designs/registry";
import { palettes, paletteNames } from "@/components/design-system/palettes";

const DesignContext = createContext(null);

export function DesignProvider({
  children,
  initialDesign = designNames[0],
  initialPalette = paletteNames[0],
}) {
  const [designName, setDesignName] = useState(initialDesign);
  const [paletteName, setPaletteName] = useState(initialPalette);

  // Dialog·Dropdown 은 body 로 포털되므로 <html> 에 팔레트를 걸어야 함께 바뀜
  useEffect(() => {
    document.documentElement.dataset.palette = paletteName;
  }, [paletteName]);

  const value = {
    designName,
    setDesignName,
    designNames,
    designs: designRegistry,
    components: designRegistry[designName],
    paletteName,
    setPaletteName,
    palettes,
  };

  return (
    <DesignContext.Provider value={value}>{children}</DesignContext.Provider>
  );
}

export function useDesign() {
  const ctx = useContext(DesignContext);
  if (!ctx) throw new Error("useDesign은 DesignProvider 내부에서만 사용하세요");
  return ctx;
}
