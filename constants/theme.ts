/**
 * Relaxed “campus closet” direction — warm, friendly, college-age.
 * Softer than the original editorial navy / copper luxury system.
 */
export const brand = {
  cream: '#FFF9F5',
  white: '#FFFFFF',
  ink: '#3F3D48',
  inkMuted: '#8B8698',
  /** Main actions, active chips, sent bubbles */
  primary: '#6B7FD7',
  primaryDark: '#5866C4',
  /** Secondary CTA / links */
  accent: '#E892A0',
  accentDeep: '#D9788A',
  border: '#EDE6DF',
  borderSoft: '#F3EDE6',
  /** Dark mode */
  night: '#454563',
  nightElevated: '#555775',
  nightInk: '#F5F2FF',
} as const;

/** Corner radii — softer than the old 4px “editorial” grid */
export const radii = {
  card: 14,
  input: 20,
  button: 22,
  chip: 999,
} as const;

export const fonts = {
  /** Headlines, logo — one friendly geometric sans */
  display: 'PlusJakartaSans_700Bold',
  displaySemibold: 'PlusJakartaSans_600SemiBold',
  sans: 'PlusJakartaSans_400Regular',
  sansMedium: 'PlusJakartaSans_500Medium',
  sansLight: 'PlusJakartaSans_300Light',
} as const;
