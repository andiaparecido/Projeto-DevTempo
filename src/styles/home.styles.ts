
import { StyleSheet } from "react-native";
import { theme } from "../theme/theme";

export const homeStyles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background
  },

  container: {
    flex: 1
  },

  header: {
    paddingTop: theme.spacing.xl,
    paddingBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md
  },

  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    textAlign: 'center'
  },

  subtitle: {
    ...theme.typography.subtitle,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginTop: theme.spacing.xs
  },

  emptyContainer: {

    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl

  },

  emptyText: {

    ...theme.typography.body,
    color: theme.colors.textLight,
    textAlign: 'center'


  },

  gpsButton: {

    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing.md,
    marginTop: theme.spacing.md,
    paddingVertical: theme.spacing.sm + 4,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48
  },

  gpsButtonText: {
    color: theme.colors.background,
    fontSize: 16,
    fontWeight: '600'
  }

});