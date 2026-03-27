
import { StyleSheet } from "react-native";
import { theme } from "../theme/theme";

export const detailsStyles = StyleSheet.create({

    safeArea: {
        flex: 1,
        backgroundColor: theme.colors.background
    },

    container: {
        flex: 1
    },

    backButton: {
        padding: theme.spacing.md,
        marginTop: theme.spacing.md
    },

    backButtonText: {
        ...theme.typography.body,
        color: theme.colors.primary,

    },

    header: {
        paddingHorizontal: theme.spacing.md,
        paddingBottom: theme.spacing.md
    },

    title: {
        ...theme.typography.title,
        color: theme.colors.text,
        textAlign: 'center'
    },

    subTitle: {
        ...theme.typography.subtitle,
        textAlign: 'center',
        marginTop: theme.spacing.xs,
        color: theme.colors.textSecondary
    },

    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: theme.spacing.xl * 2

    },

    loadingText: {
        ...theme.typography.body,
        color: theme.colors.textSecondary,
        marginTop: theme.spacing.md
    },

    retryButton: {
  backgroundColor: "#4A90E2",
  paddingVertical: 12,
  paddingHorizontal: 20,
  borderRadius: 8,
  marginTop: 16,
},

retryButtonText: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "600",
},

errorContainer: {
  alignItems: "center",
  justifyContent: "center",
  marginTop: 40,
},

errorText: {
  color: "#E74C3C",
  fontSize: 20,
  textAlign: "center",
  fontWeight: '600',
  marginBottom: theme.spacing.md
}

})