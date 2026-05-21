import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function BalanceComponent() {
    const [balance, setBalance] = useState<number | null>(null)
    const { t } = useTranslation()

    useEffect(() => {

        const handleUpdate = () => {
            const playerInfoStr = localStorage.getItem('playerInfo')
            const activeToken = localStorage.getItem('accessToken')
            if (playerInfoStr && activeToken) {
                try {
                    const playerInfo = JSON.parse(playerInfoStr)
                    setBalance(Number(playerInfo.balance))
                } catch (e) {
                    console.error("Erro ao analisar dados do jogador no BalanceComponent", e)
                    setBalance(0)
                }
            } else {
                setBalance(null)
            }
        }

        handleUpdate()

        // Ouve o evento global de atualização de saldo
        window.addEventListener('balanceUpdated', handleUpdate)

        return () => {
            window.removeEventListener('balanceUpdated', handleUpdate)
        }
    }, [])

    if (balance === null) {
        return (
            <Link
                to="/login" className="flex flex-row gap-2 px-4 py-2 bg-gradient-to-r from-cyan-400 to-cyan-600 hover:from-cyan-500 hover:to-cyan-700 text-slate-950 font-bold rounded-xl transition-all duration-300 cursor-pointer items-center shadow-md shadow-cyan-500/10 text-xs">
                {t('header.loginRegister')}
            </Link>
        )
    }
    return (
        <div>
            <Link
                to="/profile"
                className="flex flex-row gap-2 px-4 py-2 bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700/60 font-bold rounded-xl transition-all duration-300 cursor-pointer items-center shadow-sm hover:border-cyan-500/30"
            >
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-4 h-4 text-cyan-400">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                <span className="text-xs font-semibold text-slate-400 hidden sm:inline">{t('simpleBet.yourBalance').replace(':', '')}:</span>
                <span className="text-cyan-400 font-extrabold text-xs">
                    {balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
            </Link>
        </div>
    )
}
