import { useState, useEffect } from 'react'
import useSWR from 'swr'
import { useTranslation } from 'react-i18next'
import { api } from '../services/api.service'

interface Transaction {
  id: string
  amount: number
  type: 'bet' | 'win' | 'cancel'
  createdAt: string
}

interface FetchTransactionsResponse {
  data: Transaction[]
  total: number
  page: number
  limit: number
}

interface Bet {
  id: string
  amount: number
  status: 'win' | 'lost' | 'canceled'
  createdAt: string
  winAmount: number | null
}

interface FetchBetsResponse {
  data: Bet[]
  total: number
}

export default function ProfilePage() {
  const { t, i18n } = useTranslation()
  const [token, setToken] = useState<string | null>(null)
  const [playerName, setPlayerName] = useState('Jogador')
  const [playerEmail, setPlayerEmail] = useState('')
  const [playerBalance, setPlayerBalance] = useState(0)
  const [playerId, setPlayerId] = useState('')

  const displayName = playerName === 'Jogador' ? t('jogador') : playerName

  const [page, setPage] = useState(1)
  const limit = 5

  useEffect(() => {
    const handleUpdate = () => {
      const playerInfoStr = localStorage.getItem('playerInfo')
      const activeToken = localStorage.getItem('accessToken')
      if (playerInfoStr && activeToken) {
        const playerInfo = JSON.parse(playerInfoStr)
        setToken(activeToken)
        setPlayerName(playerInfo.name)
        setPlayerEmail(playerInfo.email || `${playerInfo.name.toLowerCase().replace(/\s/g, '')}@tglab.com`)
        setPlayerBalance(playerInfo.balance)
        setPlayerId(playerInfo.id)
      }
    }
    handleUpdate()
    window.addEventListener('balanceUpdated', handleUpdate)
    return () => window.removeEventListener('balanceUpdated', handleUpdate)
  }, [])

  const transactionsKey = token
    ? `/my-transactions?page=${page}&limit=${limit}`
    : null

  const { data: transData, isLoading: transLoading } = useSWR<FetchTransactionsResponse>(
    transactionsKey,
    (url: string) => api.get<FetchTransactionsResponse>(url)
  )

  const statsKey = token ? `/my-bets?page=1&limit=100` : null
  const { data: betsData } = useSWR<FetchBetsResponse>(
    statsKey,
    (url: string) => api.get<FetchBetsResponse>(url)
  )

  const calculateStats = () => {
    if (!betsData || !betsData.data) return { totalBets: 0, winRate: 0, netProfit: 0 }

    const activeBets = betsData.data.filter(b => b.status === 'win' || b.status === 'lost')
    const totalBets = activeBets.length
    const winBets = activeBets.filter(b => b.status === 'win').length

    const winRate = totalBets > 0 ? Math.round((winBets / totalBets) * 100) : 0

    const netProfit = betsData.data.reduce((acc, b) => {
      if (b.status === 'win') {
        return acc + ((b.winAmount || 0) - b.amount)
      } else if (b.status === 'lost') {
        return acc - b.amount
      }
      return acc
    }, 0)

    return {
      totalBets: betsData.data.length,
      winRate,
      netProfit
    }
  }

  const { totalBets, winRate, netProfit } = calculateStats()
  const totalPages = transData ? Math.ceil(transData.total / limit) : 0

  return (
    <div className="text-slate-100 p-6 md:p-10 relative overflow-hidden bg-slate-900/40 rounded-3xl mt-4 max-w-6xl mx-auto border border-slate-800/60 shadow-xl">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        <div className="lg:col-span-1 space-y-6">
          <h2 className="text-lg font-bold text-white">{t('profile.title')}</h2>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 bg-gradient-to-tr from-cyan-500 to-cyan-700 rounded-full flex items-center justify-center text-slate-950 font-extrabold text-xl mx-auto shadow-md">
              {displayName.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()}
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white">{displayName}</h3>
              <p className="text-slate-500 text-xs">{playerEmail}</p>
            </div>
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60 text-xs font-semibold flex justify-between items-center">
              <span className="text-slate-400">{t('profile.balanceLabel')}</span>
              <span className="text-cyan-400 text-sm font-extrabold">
                R$ {playerBalance.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <div className="text-[10px] text-slate-500 font-mono">
              Wallet: #{playerId.slice(0, 16)}...
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">{t('profile.statsTitle')}</h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1">{t('profile.predictions')}</span>
                <span className="font-extrabold text-white text-sm">{totalBets}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1">{t('profile.rate')}</span>
                <span className="font-extrabold text-cyan-400 text-sm">{winRate}%</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800/60">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block mb-1">{t('profile.profit')}</span>
                <span className={`font-extrabold text-sm ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {netProfit >= 0 ? '+' : ''}{netProfit.toFixed(0)}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-white">{t('profile.historyTitle')}</h2>

          <div className="bg-slate-900 border border-slate-800 rounded-xl shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs md:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-900 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <th className="py-3.5 px-6">{t('profile.txId')}</th>
                    <th className="py-3.5 px-6">{t('profile.date')}</th>
                    <th className="py-3.5 px-6">{t('profile.type')}</th>
                    <th className="py-3.5 px-6 text-right">{t('profile.value')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {transLoading ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-500">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <span className="w-5 h-5 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></span>
                          <span className="text-xs">{t('profile.loading')}</span>
                        </div>
                      </td>
                    </tr>
                  ) : !transData || transData.data.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-12 text-center text-slate-500 text-xs">
                        {t('profile.noTransactions')}
                      </td>
                    </tr>
                  ) : (
                    transData.data.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-900/30 transition-colors">
                        <td className="py-3.5 px-6 font-mono text-[10px] text-slate-400">
                          #{tx.id.slice(0, 8)}...
                        </td>
                        <td className="py-3.5 px-6 text-slate-300">
                          {new Date(tx.createdAt).toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR')}
                        </td>
                        <td className="py-3.5 px-6">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${tx.type === 'win'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : tx.type === 'bet'
                              ? 'bg-rose-500/10 text-rose-400'
                              : 'bg-cyan-500/10 text-cyan-400'
                            }`}>
                            {tx.type === 'win' ? t('profile.txWin') : tx.type === 'bet' ? t('profile.txBet') : t('profile.txRefund')}
                          </span>
                        </td>
                        <td className={`py-3.5 px-6 text-right font-extrabold ${tx.type === 'win' || tx.type === 'cancel'
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                          }`}>
                          {tx.type === 'win' || tx.type === 'cancel' ? '+' : '-'} R$ {tx.amount.toFixed(2)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex justify-between items-center bg-slate-900 border-t border-slate-800 py-3 px-6">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  className="px-3 py-1.5 bg-slate-950 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold rounded-lg cursor-pointer"
                >
                  {t('profile.prev')}
                </button>
                <span className="text-xs text-slate-400 font-semibold">
                  {t('profile.pageOf', { page, totalPages })}
                </span>
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  className="px-3 py-1.5 bg-slate-950 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold rounded-lg cursor-pointer"
                >
                  {t('profile.next')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}