import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function PainelPrincipalComponent({ playerName }: { playerName: string }) {
    const { t } = useTranslation()
    const displayedPlayerName = playerName === 'Jogador' ? t('jogador') : playerName

    return (
        <section className="bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/20 border border-slate-800/80 p-8 rounded-2xl relative shadow-md">
            <div className="absolute top-0 right-0 w-48 h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent pointer-events-none"></div>

            <div className="relative z-10 space-y-3">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 px-3 py-1 rounded-full border border-cyan-800/30">
                    {t('home.welcome')}
                </span>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mt-2">
                    {t('home.welcome')}, <span className="bg-gradient-to-r from-cyan-400 to-cyan-600 bg-clip-text text-transparent">{displayedPlayerName}</span>!
                </h1>
                <p className="text-slate-400 text-sm max-w-lg">
                    {t('home.subtitle')}
                </p>
                <div className="pt-3 flex flex-wrap gap-4">
                    <Link
                        to="/simple-bet"
                        className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/40 transition-all duration-300 cursor-pointer"
                    >
                        {t('home.simpleBet')}
                    </Link>
                    <Link
                        to="/history"
                        className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-xl transition-all duration-300 cursor-pointer"
                    >
                        {t('home.betHistory')}
                    </Link>
                </div>
            </div>
        </section>
    )
}