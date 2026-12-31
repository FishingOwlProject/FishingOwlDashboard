import type { PreviewAppColors } from '../../../../types/PreviewAppColors'

export const getFishPreviewStyles = (colors: PreviewAppColors) => {
  const text = {
    fontFamily:
      '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    letterSpacing: 0,
    lineHeight: 'normal',
    overflowWrap: 'anywhere',
  }

  return {
    screen: {
      backgroundColor: colors.background.app,
      borderRadius: '8px',
      overflow: 'hidden',
      pb: '32px',
    },

    heroContainer: {
      position: 'relative',
      width: '100%',
      height: 340,
      overflow: 'hidden',
      backgroundColor: colors.background.card,
    },

    heroImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: 'left center',
      display: 'block',
    },

    imagePlaceholder: {
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: colors.background.secondarySoft,
      color: colors.text.muted,
    },

    imageOverlay: {
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 95,
      backgroundColor: 'rgba(0,0,0,0.48)',
    },

    backButton: {
      ...text,
      position: 'absolute',
      top: 70,
      left: 16,
      display: 'flex',
      alignItems: 'center',
      gap: '4px',
      color: '#FFFFFF',
      fontSize: 15,
      fontWeight: 600,
    },

    heroText: {
      position: 'absolute',
      bottom: 17,
      left: 18,
      right: 75,
      display: 'flex',
      flexDirection: 'column',
      gap: '2px',
    },

    fishName: {
      ...text,
      color: '#FFFFFF',
      fontSize: 30,
      fontWeight: 800,
      textShadow: '1px 2px 4px rgba(0,0,0,0.35)',
    },

    latinName: {
      ...text,
      color: '#FFFFFF',
      fontSize: 14,
      fontStyle: 'italic',
      opacity: 0.95,
    },

    favoriteButton: {
      position: 'absolute',
      bottom: 19,
      right: 18,
      width: 44,
      height: 44,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.45)',
      color: colors.favorite,
    },

    detailsContent: {
      px: '16px',
      pt: '14px',
    },

    card: {
      backgroundColor: colors.background.card,
      border: '1px solid',
      borderColor: colors.border.card,
      borderRadius: '18px',
      p: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '22px',
    },

    statusRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
    },

    statusText: {
      ...text,
      fontSize: 15,
      fontWeight: 700,
    },

    divider: {
      height: '1px',
      backgroundColor: colors.border.subtle,
    },

    section: {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
    },

    sectionHeading: {
      display: 'flex',
      alignItems: 'center',
      gap: '9px',
    },

    sectionTitle: {
      ...text,
      fontSize: 16,
      fontWeight: 700,
      color: colors.text.main,
    },

    description: {
      ...text,
      fontSize: 14,
      lineHeight: '22px',
      color: colors.text.muted,
      whiteSpace: 'pre-wrap',
    },

    protectionValues: {
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    },

    protectionRow: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '12px',
    },

    protectionLabel: {
      ...text,
      flex: 1,
      fontSize: 14,
      lineHeight: '21px',
      color: colors.text.muted,
    },

    protectionValue: {
      ...text,
      fontSize: 15,
      fontWeight: 700,
      color: colors.text.main,
    },
  }
}