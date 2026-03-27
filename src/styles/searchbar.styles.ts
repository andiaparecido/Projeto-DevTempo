
import { StyleSheet } from "react-native";
import { theme } from "../theme/theme";

export const searchbarStyles = StyleSheet.create({

    conatiner: {
        padding: theme.spacing.md

    },

    inputContainer: {
        flexDirection: 'row',
        gap: theme.spacing.md
    },

    input: {
        flex: 1,
        backgroundColor: theme.colors.cardBackground,
        borderWidth: 1,
        borderColor: theme.colors.border,
        borderRadius: 12,
        padding: theme.spacing.md,
        fontSize: 16,
        color: theme.colors.text
    },

    button: {
        backgroundColor: theme.colors.primary,
        borderRadius: 12,
        padding: theme.spacing.md,
        paddingHorizontal: theme.spacing.lg,
        alignItems: 'center',
        justifyContent: 'center'
    },

    buttonText: {
        color: theme.colors.cardBackground,
        fontSize: 16,
        fontWeight: '600'
    }
})