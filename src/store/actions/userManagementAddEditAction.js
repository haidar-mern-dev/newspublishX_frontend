export const setLoading = (loading) => ({
    type: 'LOADING',
    payload: loading,
});

export const setEdit = (values) => ({
    type: 'IS_EDIT',
    payload: values,
});

export const setEditReset = (value) => ({
    type: 'RESET_EDIT',
    payload: value,
})