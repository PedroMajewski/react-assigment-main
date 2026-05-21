import { useEffect } from "react"
import { useSWRConfig } from "swr"

//-- AUXILIADO COM IA -- 

export function useWebSocket() {
    const { mutate } = useSWRConfig()

    useEffect(() => {
        const token = localStorage.getItem('accessToken')
        if (!token) return

        // Estabelece a conexão WebSocket com o backend local
        const socket = new WebSocket('ws://localhost:3000')

        socket.onopen = () => {
            // Autentica a conexão no WebSocket do backend enviando o token
            socket.send(JSON.stringify({ type: 'auth', token }))
        }

        socket.onmessage = (event) => {
            try {
                const message = JSON.parse(event.data)

                if (message.type === 'update') {
                    // Atualiza o saldo do localStorage em tempo real
                    const playerInfoStr = localStorage.getItem('playerInfo')
                    if (playerInfoStr) {
                        const playerInfo = JSON.parse(playerInfoStr)
                        playerInfo.balance = message.balance
                        localStorage.setItem('playerInfo', JSON.stringify(playerInfo))
                    }

                    // Dispara o evento global para que o Header e o userBalance se atualizem visualmente
                    window.dispatchEvent(new Event('balanceUpdated'))

                    // Mutaciona o cache das chamadas SWR para atualizar tabelas e estatísticas instantaneamente
                    mutate((key) => typeof key === 'string' && (
                        key.includes('/my-bets') ||
                        key.includes('/my-transactions')
                    ))
                }
            } catch (e) {
                console.error("Erro ao processar mensagem do WebSocket:", e)
            }
        }

        socket.onerror = (err) => {
            console.error("Erro na conexão WebSocket:", err)
        }

        return () => {
            if (socket.readyState === 1) {
                socket.close()
            } else if (socket.readyState === 0) {
                socket.onopen = () => socket.close()
            }
        }
    }, [mutate])
}
