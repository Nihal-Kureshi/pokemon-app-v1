import { Spacing } from "../theme";
import { ViewMode } from "../types/Pokemon";
import { TABLET_BREAKPOINT } from "./constant";

export function getColumnWrapperStyle(
  viewMode: ViewMode,
  windowWidth: number,
): object | undefined {
  const isTablet = windowWidth >= TABLET_BREAKPOINT;
  const shouldShowColumns =
    viewMode === "grid" || (viewMode === "list" && isTablet);

  if (!shouldShowColumns) return undefined;

  if (viewMode === "list" && isTablet) {
    return {
      justifyContent: "flex-start",
      paddingHorizontal: Spacing.md,
      gap: Spacing.md,
    };
  }

  return isTablet
    ? {
        justifyContent: "flex-start",
        paddingHorizontal: Spacing.md,
        gap: Spacing.md,
      }
    : {
        justifyContent: "flex-start",
        paddingHorizontal: Spacing.sm,
        gap: Spacing.sm,
      };
}
