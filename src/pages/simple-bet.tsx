import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { api } from '../services/api.service'

export default function SimpleBetPage() {
  const { t, i18n } = useTranslation()
  const [balance, setBalance] = useState<number>(0)
  const [betAmount, setBetAmount] = useState<string>('10')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [result, setResult] = useState<{ status: 'win' | 'lost'; winAmount: number | null } | null>(null)

  const loadBalance = () => {
    const playerInfoStr = localStorage.getItem('playerInfo')
    if (playerInfoStr) {
      const playerInfo = JSON.parse(playerInfoStr)
      setBalance(Number(playerInfo.balance))
    }
  }

  useEffect(() => {
    loadBalance()
    window.addEventListener('balanceUpdated', loadBalance)
    return () => window.removeEventListener('balanceUpdated', loadBalance)
  }, [])

  const handlePlaceBet = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setResult(null)

    const amountNum = parseFloat(betAmount)
    if (isNaN(amountNum) || amountNum < 1) {
      setError(t('simpleBet.minAmountError'))
      return
    }

    if (balance < amountNum) {
      setError(t('simpleBet.insufficientBalance'))
      return
    }

    const token = localStorage.getItem('accessToken')
    if (!token) {
      setError(t('simpleBet.loginError'))
      return
    }

    setLoading(true)

    try {
      const data = await api.post<any>('/bet', { amount: amountNum })

      if (data.message) {
        setError(data.message)
        setLoading(false)
        return
      }

      const playerInfoStr = localStorage.getItem('playerInfo')
      if (playerInfoStr) {
        const playerInfo = JSON.parse(playerInfoStr)
        playerInfo.balance = data.balance
        localStorage.setItem('playerInfo', JSON.stringify(playerInfo))
      }

      window.dispatchEvent(new Event('balanceUpdated'))
      setResult({
        status: data.winAmount !== null ? 'win' : 'lost',
        winAmount: data.winAmount,
      })
    } catch (err: any) {
      setError(err.message || t('history.errorLoading'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-slate-900/60 border border-slate-800 rounded-3xl backdrop-blur-md shadow-xl text-slate-100 space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-extrabold text-white">{t('simpleBet.title')}</h2>
        <p className="text-slate-400 text-xs">{t('simpleBet.subtitle')}</p>
      </div>

      <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex justify-between items-center text-sm font-semibold">
        <span className="text-slate-400">{t('simpleBet.yourBalance')}</span>
        <span className="text-cyan-400 font-extrabold">
          R$ {balance.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 })}
        </span>
      </div>

      {result && (
        <div className={`p-4 rounded-xl text-center text-xs font-bold border ${result.status === 'win'
          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
          : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
          }`}>
          {result.status === 'win'
            ? t('simpleBet.winMessage', { amount: result.winAmount?.toLocaleString(i18n.language === 'en' ? 'en-US' : 'pt-BR', { minimumFractionDigits: 2 }) })
            : t('simpleBet.lostMessage')}
        </div>
      )}

      {error && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-xs font-semibold text-center">
          {error}
        </div>
      )}

      <form onSubmit={handlePlaceBet} className="space-y-4">
        <div className="space-y-1.5">
          <label htmlFor="amount" className="text-xs font-bold uppercase tracking-wider text-slate-400 block">{t('simpleBet.inputLabel')}</label>
          <div className='flex flex-row items-center gap-2 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 font-extrabold focus:outline-none focus:border-cyan-500 text-sm'>
            <span className="text-slate-400 font-bold">R$</span>
            <input
              id="amount"
              type="number"
              min="1"
              value={betAmount}
              onChange={(e) => setBetAmount(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 font-extrabold focus:outline-none focus:border-cyan-500 text-sm"
            />
            <span className="text-slate-400 font-bold">.00</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="text-white w-full py-3 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 font-bold rounded-xl shadow-md transition-all cursor-pointer disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 text-xs"
        >
          {loading ? (
            <span className=" w-4 h-4 border-2 border-slate-950/30 border-t-slate-950 rounded-full animate-spin"></span>
          ) : (
            t('simpleBet.buttonBet')
          )}
        </button>
      </form>
    </div>
  )
}
