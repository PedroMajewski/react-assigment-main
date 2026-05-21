import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function DestaquesComponent() {
    const { t, i18n } = useTranslation()

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-white tracking-tight">{t('home.quickHighlights')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-all">
                    <div className="space-y-2">
                        <span className="text-[10px] font-bold text-rose-400 bg-rose-950/30 px-2 py-0.5 rounded border border-rose-800/20">
                            {i18n.language === 'pt' ? 'AO VIVO' : 'LIVE'} • Champions League
                        </span>
                        <h4 className="font-bold text-white text-sm">Real Madrid vs Manchester City</h4>
                        <p className="text-xs text-slate-400">{t('home.oddsText')}</p>
                    </div>
                    <Link to="/simple-bet" className="px-4 py-2 bg-slate-950 border border-slate-800 hover:border-cyan-500 text-cyan-400 font-bold text-xs rounded-lg transition-all">
                        {t('home.betButton')}
                    </Link>
                </div>

                <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-all">
                    <div className="space-y-2">
                        <span className="text-[10px] font-bold text-orange-400 bg-orange-950/30 px-2 py-0.5 rounded border border-orange-800/20">
                            {i18n.language === 'pt' ? 'PRÉ-JOGO' : 'PRE-GAME'} • NBA Playoffs
                        </span>
                        <h4 className="font-bold text-white text-sm">Boston Celtics vs LA Lakers</h4>
                        <p className="text-xs text-slate-400">{t('home.openBets')}</p>
                    </div>
                    <Link to="/simple-bet" className="px-4 py-2 bg-slate-950 border border-slate-800 hover:border-cyan-500 text-cyan-400 font-bold text-xs rounded-lg transition-all">
                        {t('home.betButton')}
                    </Link>
                </div>
            </div>
        </section>
    )
}