import { ViewMode } from "../types/Pokemon";
import { TABLET_BREAKPOINT } from "./constant";

export function getNumColumns(viewMode: ViewMode, windowWidth: number): number {
  const isTablet = windowWidth >= TABLET_BREAKPOINT;
  if (viewMode === "grid") {
    return isTablet ? 4 : 2;
  }
  return isTablet ? 3 : 1;
}
