import { Link, useNavigate } from "react-router-dom"
import BalanceComponent from "./userBalance"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { useWebSocket } from "../hooks/useWebSocket"

export default function HeaderComponent() {
    const navigate = useNavigate()
    const { t, i18n } = useTranslation()
    const [isLoggedIn, setIsLoggedIn] = useState(false)

    // Inicializa o WebSocket global de forma reativa a conexões autenticadas
    useWebSocket()

    useEffect(() => {
        const checkAuth = () => {
            const token = localStorage.getItem('accessToken')
            setIsLoggedIn(!!token)
        }

        checkAuth()

        window.addEventListener('balanceUpdated', checkAuth)
        return () => {
            window.removeEventListener('balanceUpdated', checkAuth)
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('playerInfo')
        window.dispatchEvent(new Event('balanceUpdated'))
        navigate('/login')
    }

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng)
        localStorage.setItem('i18nextLng', lng)
    }

    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 p-4 px-6 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80 shadow-lg flex justify-center">
                <div className="max-w-6xl w-full flex flex-row justify-between items-center relative">
                    <h1 className="font-bold text-xl md:text-2xl bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent cursor-pointer hover:scale-105 duration-300">
                        <Link to="/">TGLAB React</Link>
                    </h1>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex md:absolute md:left-1/2 md:-translate-x-1/2 items-center gap-4">
                        <span className="cursor-pointer hover:text-cyan-500 transition-all duration-300 text-white font-semibold text-sm">
                            <Link to="/">{t('header.home')}</Link>
                        </span>
                        <span className="cursor-pointer hover:text-cyan-500 transition-all duration-300 text-white font-semibold text-sm">
                            <Link to="/simple-bet">{t('header.bet')}</Link>
                        </span>
                        <span className="cursor-pointer hover:text-cyan-500 transition-all duration-300 text-white font-semibold text-sm">
                            <Link to="/history">{t('header.history')}</Link>
                        </span>
                        <span className="cursor-pointer hover:text-cyan-500 transition-all duration-300 text-white font-semibold text-sm">
                            <Link to="/profile">{t('header.profile')}</Link>
                        </span>
                    </nav>

                    <div className="flex items-center gap-2 md:gap-3">
                        <BalanceComponent />

                        {/* Seletor de Idioma */}
                        <button
                            onClick={() => changeLanguage(i18n.language === 'pt' ? 'en' : 'pt')}
                            className="px-2 md:px-2.5 py-1.5 md:py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700/60 text-slate-300 hover:text-white rounded-xl text-[10px] font-extrabold transition-all duration-300 cursor-pointer shadow-sm flex items-center justify-center uppercase tracking-wider"
                            title={i18n.language === 'pt' ? "Switch to English" : "Mudar para Português"}
                        >
                            {i18n.language === 'pt' ? 'EN' : 'PT'}
                        </button>

                        {isLoggedIn && (
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center p-2 bg-slate-800 hover:bg-rose-500/10 border border-slate-700/60 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 rounded-xl transition-all duration-300 cursor-pointer shadow-sm"
                                title={t('header.logout')}
                            >
                                <svg
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                    className="w-4 h-4"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                    />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Mobile Navigation Tab Bar (iOS / Android style) */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-950/95 backdrop-blur-lg border-t border-slate-900 shadow-2xl flex flex-row justify-around py-2 md:hidden">
                <Link to="/" className="flex flex-col items-center gap-1 text-[9px] font-bold text-slate-400 hover:text-cyan-400 transition-colors">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>{t('header.home')}</span>
                </Link>
                <Link to="/simple-bet" className="flex flex-col items-center gap-1 text-[9px] font-bold text-slate-400 hover:text-cyan-400 transition-colors">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{t('header.bet')}</span>
                </Link>
                <Link to="/history" className="flex flex-col items-center gap-1 text-[9px] font-bold text-slate-400 hover:text-cyan-400 transition-colors">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                    <span>{t('header.history')}</span>
                </Link>
                <Link to="/profile" className="flex flex-col items-center gap-1 text-[9px] font-bold text-slate-400 hover:text-cyan-400 transition-colors">
                    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <span>{t('header.profile')}</span>
                </Link>
            </nav>
        </>
    )
}
