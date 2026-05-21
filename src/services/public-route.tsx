import { Navigate } from "react-router-dom"

interface Props {
    children: React.ReactNode
}

export default function PublicOnlyRoute({ children }: Props) {
    const token = localStorage.getItem('accessToken')
    return token ? <Navigate to="/" replace /> : <>{children}</>
}
