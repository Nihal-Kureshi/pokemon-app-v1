import { Spacing } from "../theme";

export function getWrapperStyle(isTablet: boolean) {
  return {
    marginHorizontal: isTablet ? 0 : 16,
    marginVertical: isTablet ? Spacing.xs : Spacing.sm,
    flex: isTablet ? 1 / 3 : 1,
  };
}

export function getCardStyle(isTablet: boolean) {
  return {
    padding: isTablet ? Spacing.md : Spacing.lg,
    minHeight: isTablet ? 150 : 124,
  };
}

export function getImageStyle(isTablet: boolean) {
  return {
    width: isTablet ? 70 : 102,
    height: isTablet ? 70 : 102,
  };
}

export function getRightStyle(isTablet: boolean) {
  return {
    width: isTablet ? 80 : 112,
  };
}

export function getLeftStyle(isTablet: boolean) {
  return {
    paddingRight: isTablet ? Spacing.sm : Spacing.md,
    flex: 1,
  };
}

export function getNameTextStyle(isTablet: boolean) {
  return {
    fontSize: isTablet ? 15 : 22,
    fontWeight: isTablet ? ("700" as const) : ("900" as const),
    lineHeight: isTablet ? 18 : 26,
  };
}

export function getBadgesStyle(isTablet: boolean) {
  return {
    gap: isTablet ? 4 : Spacing.sm,
    marginTop: isTablet ? 4 : Spacing.md,
    flexWrap: "wrap" as const,
  };
}
