export const InputCreateTheme = (theme) => ({
    colors: {
        primary: theme['border-alternative-color-1'], // Cor do label quando o campo está ativo
        text: theme['text-basic-color'], // Cor do texto digitado
        placeholder: theme['color-primary-300'], // Cor do placeholder
    },
})