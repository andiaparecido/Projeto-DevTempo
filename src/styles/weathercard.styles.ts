
import { theme } from "@/theme/theme";
import { StyleSheet } from "react-native";

export const weatherCardStyles = StyleSheet.create({

    card: {
        backgroundColor: theme.colors.cardBackground,
        borderRadius: 16,
        padding: theme.spacing.lg,
        marginHorizontal: theme.spacing.md,
        marginVertical: theme.spacing.sm,
        alignItems: 'center'

    },

    cityName: {
        ...theme.typography.title,
        color: theme.colors.text,
        marginBottom: theme.spacing.xs
    },

    weatherIcon: {
        width: 100,
        height: 100,
        marginBottom: theme.spacing.sm
    },

    temperatura: {
        fontSize: 64,
        fontWeight: 'bold',
        color: theme.colors.primary,
        marginVertical: theme.spacing.md
    },

    description: {
        ...theme.typography.subtitle,
        color: theme.colors.textSecondary,
        textTransform: 'capitalize',
        marginBottom: theme.spacing.md
    },

    detailsContainer: {
        flexDirection: 'row',
        marginTop: theme.spacing.md,
        gap: theme.spacing.lg,

    },

    detailItems: {
        alignItems: 'center',

    },

    detailLabel: {
        ...theme.typography.caption,
        color: theme.colors.textLight,
        marginBottom: theme.spacing.xs
    },

    detailValue: {
        ...theme.typography.body,
        color: theme.colors.text,

    }

    })