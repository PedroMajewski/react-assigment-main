import { useState, useEffect } from 'react'
import useSWR, { useSWRConfig } from 'swr'
import { useTranslation } from 'react-i18next'
import { api } from '../services/api.service'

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
  page: number
  limit: number
}

export default function HistoryPage() {
  const { t, i18n } = useTranslation()
  const { mutate } = useSWRConfig()
  const [token, setToken] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [cancelLoadingId, setCancelLoadingId] = useState<string | null>(null)
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null)

  const limit = 5

  useEffect(() => {
    setToken(localStorage.getItem('accessToken'))

    const handleLoginChange = () => {
      setToken(localStorage.getItem('accessToken'))
    }

    window.addEventListener('balanceUpdated', handleLoginChange)
    return () => window.removeEventListener('balanceUpdated', handleLoginChange)
  }, [])

  const swrKey = token
    ? `/my-bets?page=${page}&limit=${limit}${statusFilter ? `&status=${statusFilter}` : ''}`
    : null

  const { data, error, isLoading } = useSWR<FetchBetsResponse>(
    swrKey,
    (url: string) => api.get<FetchBetsResponse>(url),
    {
      revalidateOnFocus: true,
    }
  )

  const handleCancelBet = async (betId: string) => {
    if (!token) return
    setMessage(null)
    setCancelLoadingId(betId)

    try {
      const dataRes = await api.delete<any>(`/my-bet/${betId}`)

      if (dataRes.message) {
        throw new Error(dataRes.message || t('history.errorCancel'))
      }

      const playerInfoStr = localStorage.getItem('playerInfo')
      if (playerInfoStr) {
        const playerInfo = JSON.parse(playerInfoStr)
        playerInfo.balance = dataRes.balance
        localStorage.setItem('playerInfo', JSON.stringify(playerInfo))
      }

      window.dispatchEvent(new Event('balanceUpdated'))
      setMessage({ text: t('history.successCancel'), type: 'success' })

      // Revalida a tabela
      mutate(swrKey)
    } catch (err: any) {
      setMessage({ text: err.message || t('history.errorCancel'), type: 'error' })
    } finally {
      setCancelLoadingId(null)
    }
  }

  const totalPages = data ? Math.ceil(data.total / limit) : 0

  return (
    <div className="text-slate-100 p-6 md:p-10 relative overflow-hidden bg-slate-900/40 rounded-3xl mt-4 max-w-6xl mx-auto border border-slate-800/60 shadow-xl">
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-white">{t('history.title')}</h1>
          <p className="text-slate-400 text-sm">{t('history.subtitle')}</p>
        </div>

        {message && (
          <div className={`p-4 rounded-lg border text-xs transition-all duration-300 ${message.type === 'success'
            ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
            : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
            }`}>
            {message.text}
          </div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 border border-slate-800/80 p-4 rounded-xl">
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {[
              { label: t('history.filterAll'), value: '' },
              { label: t('history.filterWins'), value: 'win' },
              { label: t('history.filterLosses'), value: 'lost' },
              { label: t('history.filterCanceled'), value: 'canceled' },
            ].map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => { setStatusFilter(filter.value); setPage(1); }}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg border transition-all cursor-pointer ${statusFilter === filter.value
                  ? 'bg-cyan-500 border-cyan-400 text-slate-950 shadow-sm'
                  : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-white'
                  }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400 font-medium">
            {t('history.totalRecords')} <span className="text-cyan-400 font-bold">{data?.total || 0}</span>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs md:text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-slate-900 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                  <th className="py-3.5 px-6">{t('history.tableBetId')}</th>
                  <th className="py-3.5 px-6">{t('history.tableDate')}</th>
                  <th className="py-3.5 px-6">{t('history.tableValue')}</th>
                  <th className="py-3.5 px-6">{t('history.tableStatus')}</th>
                  <th className="py-3.5 px-6">{t('history.tableResult')}</th>
                  <th className="py-3.5 px-6 text-right">{t('history.tableAction')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500">
                      <div className="flex flex-col items-center justify-center gap-2">
                        <span className="w-6 h-6 border-2 border-cyan-500/20 border-t-cyan-500 rounded-full animate-spin"></span>
                        <span className="text-xs">{t('history.loading')}</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-rose-400 text-xs font-semibold">
                      {t('history.errorLoading')}
                    </td>
                  </tr>
                ) : !data || data.data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-500 text-xs">
                      {t('history.noBets')}
                    </td>
                  </tr>
                ) : (
                  data.data.map((bet) => (
                    <tr key={bet.id} className="hover:bg-slate-900/30 transition-colors">
                      <td className="py-3.5 px-6 font-mono text-[10px] text-slate-400 select-all">
                        #{bet.id.slice(0, 8)}...
                      </td>
                      <td className="py-3.5 px-6 text-slate-300">
                        {new Date(bet.createdAt).toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR')}
                      </td>
                      <td className="py-3.5 px-6 text-slate-200 font-bold">
                        R$ {bet.amount.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 })}
                      </td>
                      <td className="py-3.5 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${bet.status === 'win'
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                          : bet.status === 'lost'
                            ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                            : 'bg-slate-800 border-slate-700 text-slate-400'
                          }`}>
                          {bet.status === 'win' ? t('history.statusWin') : bet.status === 'lost' ? t('history.statusLost') : t('history.statusCanceled')}
                        </span>
                      </td>
                      <td className="py-3.5 px-6 font-bold">
                        {bet.status === 'win' ? (
                          <span className="text-emerald-400">+ R$ {bet.winAmount?.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 })}</span>
                        ) : bet.status === 'lost' ? (
                          <span className="text-rose-400">- R$ {bet.amount.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 })}</span>
                        ) : (
                          <span className="text-slate-500">{t('history.resultRefund')}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        {bet.status !== 'canceled' && (
                          <button
                            type="button"
                            onClick={() => handleCancelBet(bet.id)}
                            disabled={cancelLoadingId !== null}
                            className="px-3 py-1 bg-slate-950 border border-slate-800 hover:border-rose-500 hover:text-rose-400 text-slate-400 font-bold text-xs rounded-lg transition-all cursor-pointer"
                          >
                            {cancelLoadingId === bet.id ? t('history.actionCanceling') : t('history.actionCancel')}
                          </button>
                        )}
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
                {t('history.prev')}
              </button>
              <span className="text-xs text-slate-400 font-semibold">
                {t('history.pageOf', { page, totalPages })}
              </span>
              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                className="px-3 py-1.5 bg-slate-950 border border-slate-800 disabled:opacity-40 disabled:pointer-events-none text-xs font-bold rounded-lg cursor-pointer"
              >
                {t('history.next')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
