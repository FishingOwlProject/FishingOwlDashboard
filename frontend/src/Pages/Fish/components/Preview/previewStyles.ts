import type { PreviewAppColors } from "../../../../types/PreviewAppColors";

export const getFishPreviewStyles = (colors: PreviewAppColors) => ({
  screen: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.75,
    backgroundColor: colors.background.app,
    color: colors.text.main,
    maxHeight: '75vh',
    overflowY: 'auto',
    p: 2,
    borderRadius: 2,
  },

  heroImageContainer: {
    position: 'relative',
    width: '100%',
    height: 280,
    borderRadius: 2,
    overflow: 'hidden',
    flexShrink: 0,
  },

  heroImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },

  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    background: colors.background.overlay,
  },

  fishName: {
    position: 'absolute',
    bottom: 10,
    left: 20,
    color: colors.text.onPrimary,
    fontSize: 36,
    fontWeight: 700,
    textShadow: '1px 2px 4px rgba(0, 0, 0, 0.35)',
  },

  favoriteButton: {
    position: 'absolute',
    right: 16,
    bottom: 12,
    width: 48,
    height: 48,
    borderRadius: '50%',
    backgroundColor: colors.background.overlay,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: colors.favorite,
  },

  mainCard: {
    backgroundColor: colors.background.card,
    borderRadius: 2,
    p: 2.25,
    display: 'flex',
    flexDirection: 'column',
    gap: 1.5,
  },

  infoBlock: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    mt: 1,
  },

  infoTitle: {
    color: colors.text.main,
    fontSize: 18,
    fontWeight: 700,
  },

  description: {
    color: colors.text.main,
    fontSize: 16,
    lineHeight: 1.4,
    whiteSpace: 'pre-wrap',
    overflowWrap: 'anywhere',
  },

  sectionCard: {
    backgroundColor: colors.background.card,
    borderRadius: 2,
    p: 2,
  },

  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 1.75,
  },

  sectionIconContainer: {
    width: 42,
    height: 42,
    borderRadius: '50%',
    backgroundColor: colors.background.primarySoft,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  sectionTitle: {
    color: colors.text.main,
    fontSize: 22,
    fontWeight: 700,
  },

  sectionContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1.25,
    ml: '57px',
    mt: 2,
  },
})
