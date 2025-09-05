import React from "react";
import { TextInput, Text } from "react-native-paper";
import { Layout, Datepicker } from "@ui-kitten/components";
import { handleChange } from "./handleChange";

export default formEditPlantio = (form, styles, theme, InputTheme, setForm) => {
    return (
        <>
            <TextInput
                label={<Text style={{ color: theme["text-hint-color"] }}>Nome Plantio</Text>}
                value={form?.nome_plantio}
                onChangeText={(text) => handleChange("nome_plantio", text, setForm, form)}
                style={styles.input}
                underlineColor={theme["text-hint-color"]}
                theme={InputTheme}
                textColor={theme["text-basic-color"]}
            />
            <TextInput
                label={<Text style={{ color: theme["text-hint-color"] }}>Tipo</Text>}
                value={form?.tipo_plantio}
                onChangeText={(text) => handleChange("tipo_plantio", text, setForm, form)}
                style={styles.input}
                underlineColor={theme["text-hint-color"]}
                theme={InputTheme}
                textColor={theme["text-basic-color"]}
            />
            <TextInput
                label={<Text style={{ color: theme["text-hint-color"] }}>Raio(Km)</Text>}
                value={form?.raio}
                onChangeText={(text) => handleChange("raio", text, setForm, form)}
                style={styles.input}
                underlineColor={theme["text-hint-color"]}
                theme={InputTheme}
                textColor={theme["text-basic-color"]}
            />
            <Layout style={{ backgroundColor: "transparent" }}>
                <Datepicker
                    label="Data Plantio"
                    date={form?.data_plantio ? new Date(form.data_plantio) : new Date()}
                    onSelect={(nextDate) => handleChange("data_plantio", nextDate, setForm, form)}
                />
            </Layout>
        </>
    );
}