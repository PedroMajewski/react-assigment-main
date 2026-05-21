import { useEffect, useState } from 'react'
import PainelPrincipalComponent from '../components/home/painelPrincipal'
import EstatisticasComponent from '../components/home/estatisticas'
import DestaquesComponent from '../components/home/destaques'

export default function HomePage() {
  const [playerName, setPlayerName] = useState('Jogador')

  useEffect(() => {
    const handleUpdate = () => {
      const playerInfoStr = localStorage.getItem('playerInfo')
      if (playerInfoStr) {
        const playerInfo = JSON.parse(playerInfoStr)
        setPlayerName(playerInfo.name)
      }

    }

    handleUpdate()
    window.addEventListener('balanceUpdated', handleUpdate)
    return () => window.removeEventListener('balanceUpdated', handleUpdate)
  }, [])

  return (
    <div className="text-slate-100 p-6 md:p-10 relative overflow-hidden bg-slate-900/40 rounded-3xl mt-4 max-w-6xl mx-auto border border-slate-800/60 shadow-xl">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="space-y-8">
        <PainelPrincipalComponent playerName={playerName} />
        <EstatisticasComponent />
        <DestaquesComponent />
      </div>
    </div>
  )
}
