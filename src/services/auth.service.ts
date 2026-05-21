
export const authService = {
    getAuthHeaders: (): HeadersInit => {
        const token = localStorage.getItem('accessToken');
        return token ? { Authorization: `Bearer ${token}` } : {};
    },
}