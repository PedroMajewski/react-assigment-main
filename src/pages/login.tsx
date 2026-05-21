import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { api } from '../services/api.service'

export default function LoginPage() {
    const { t } = useTranslation()
    const [isLoginMode, setIsLoginMode] = useState(true)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMessage, setSuccessMessage] = useState<string | null>(null)

    const navigate = useNavigate()

    const handleToggleMode = () => {
        setIsLoginMode(!isLoginMode)
        setError(null)
        setSuccessMessage(null)
        setName('')
        setPassword('')
        setConfirmPassword('')
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setSuccessMessage(null)

        //Erros Login
        if (!email || !password) {
            setError(t('login.errorForm'))
            return
        }

        //Erros Cadastro
        if (!isLoginMode) {
            if (!name) {
                setError(t('login.errorForm'))
                return
            }
            if (password !== confirmPassword) {
                setError(t('login.errorPasswordMismatch'))
                return
            }
            if (password.length < 4) {
                setError(t('login.passwordPlaceholder') + ' min length error') // or custom error or just errorForm
                return
            }
        }

        setLoading(true)

        try {
            //Login
            if (isLoginMode) {
                const data = await api.post<any>('/login', { email, password })

                if (data.message) {
                    setError(data.message)
                    setLoading(false)
                    return
                }

                localStorage.setItem('accessToken', data.accessToken)
                localStorage.setItem('playerInfo',
                    JSON.stringify({
                        id: data.id,
                        name: data.name,
                        balance: data.balance,
                        currency: data.currency,
                        email: email,
                    })
                )
                window.dispatchEvent(new Event('balanceUpdated'))
                navigate('/')
            } else {
                //Cadastro                
                const data = await api.post<any>('/register', {
                    name,
                    email,
                    password,
                    confirmPassword,
                })

                if (data.message) {
                    setError(data.message)
                    setLoading(false)
                    return
                }

                setSuccessMessage(t('login.successRegister'))
                setIsLoginMode(true)
                setName('')
                setPassword('')
                setConfirmPassword('')
            }
        } catch (err: any) {
            setError(err.message || t('history.errorLoading'))
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-4">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            <div className="w-full max-w-md bg-slate-700/20 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-md shadow-2xl space-y-6">
                <div className="text-center space-y-2">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white">
                        {isLoginMode ? t('login.tabLogin') : t('login.tabRegister')}
                    </h2>
                    <p className="text-slate-400 text-sm">
                        {t('login.subtitle')}
                    </p>
                </div>

                {error && (
                    <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-semibold text-center">
                        {error}
                    </div>
                )}

                {successMessage && (
                    <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold text-center">
                        {successMessage}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLoginMode && (
                        <div className="space-y-1.5">
                            <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {t('login.namePlaceholder')}
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ex: João Silva"
                                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none transition-all font-semibold"
                            />
                        </div>
                    )}

                    <div className="space-y-1.5">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {t('login.emailPlaceholder')}
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Ex: joao@tglab.com"
                            className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none transition-all font-semibold"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {t('login.passwordPlaceholder')}
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none transition-all font-mono"
                        />
                    </div>

                    {!isLoginMode && (
                        <div className="space-y-1.5">
                            <label htmlFor="confirmPassword" className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                {t('login.confirmPasswordPlaceholder')}
                            </label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full bg-slate-950/80 border border-slate-800 focus:border-cyan-500 rounded-xl px-4 py-3 text-slate-100 text-sm focus:outline-none transition-all font-mono"
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full hover:shadow-cyan-500/60 py-3.5 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-slate-950 font-bold rounded-xl shadow-md hover:shadow-cyan-500/10 transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 text-sm mt-6"
                    >
                        {loading ? (
                            <span className="w-5 h-5 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></span>
                        ) : (
                            isLoginMode ? t('login.buttonLogin') : t('login.buttonRegister')
                        )}
                    </button>
                </form>

                <div className="text-center pt-2">
                    <button
                        type="button"
                        onClick={handleToggleMode}
                        className="text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer"
                    >
                        {isLoginMode
                            ? t('login.tabRegister') + '?'
                            : t('login.tabLogin') + '?'}
                    </button>
                </div>

            </div>
        </div>
    )
}

