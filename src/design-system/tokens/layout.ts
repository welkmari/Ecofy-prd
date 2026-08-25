export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radii = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export const sizes = {
  minimumTouchTarget: 48,
  listItemMinimumHeight: 56,
  contentMaxWidth: 1200,
  screenMaxWidth: 430,
  mobileGutter: 16,
} as const;

export const elevation = {
  card: {
    elevation: 2,
    shadowOffset: { height: 3, width: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
  hero: {
    elevation: 5,
    shadowOffset: { height: 5, width: 0 },
    shadowOpacity: 0.14,
    shadowRadius: 10,
  },
} as const;
