export const handleChange = (field, value, setForm, form) => {
    setForm({
        ...form,
        [field]: value,
    });
};