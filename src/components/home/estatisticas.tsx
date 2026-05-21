import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"

export default function EstatisticasComponent() {
    const { t, i18n } = useTranslation()
    const [balance, setBalance] = useState<number>(0);

    useEffect(() => {

        const getUserInfo = () => {
            const playerInfoStr = localStorage.getItem('playerInfo')
            if (playerInfoStr) {
                const playerInfo = JSON.parse(playerInfoStr)
                setBalance(Number(playerInfo.balance))
            } else {
                setBalance(0)
            }
        }
        getUserInfo();

        // Ouve o evento global de atualização de saldo
        window.addEventListener('balanceUpdated', getUserInfo)

        return () => {
            window.removeEventListener('balanceUpdated', getUserInfo)
        }
    }, [])

    return (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/20 transition-all duration-300 group shadow-sm">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{t('home.totalBalance')}</p>
                        <h3 className="text-2xl font-extrabold text-cyan-400 mt-2">
                            {balance.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </h3>
                    </div>
                    <div className="p-2.5 bg-cyan-950/40 rounded-xl text-cyan-400 border border-cyan-900/30 group-hover:scale-105 transition-transform">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/20 transition-all duration-300 group shadow-sm">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            {i18n.language === 'pt' ? 'Simulador de Odds' : 'Odds Simulator'}
                        </p>
                        <h3 className="text-2xl font-extrabold text-cyan-400 mt-2">
                            {i18n.language === 'pt' ? 'Ativo' : 'Active'}
                        </h3>
                    </div>
                    <div className="p-2.5 bg-cyan-950/40 rounded-xl text-cyan-400 border border-cyan-900/30 group-hover:scale-105 transition-transform">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-cyan-500/20 transition-all duration-300 group shadow-sm">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                            {i18n.language === 'pt' ? 'Conexão API' : 'API Connection'}
                        </p>
                        <h3 className="text-2xl font-extrabold text-cyan-400 mt-2">100% Online</h3>
                    </div>
                    <div className="p-2.5 bg-cyan-950/40 rounded-xl text-cyan-400 border border-cyan-900/30 group-hover:scale-105 transition-transform">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    )
}