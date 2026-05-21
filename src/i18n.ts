import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      jogador: "player",
      header: {
        home: "Home",
        bet: "Bet",
        history: "Bet History",
        profile: "Profile",
        logout: "Logout",
        loginRegister: "Login / Register"
      },
      home: {
        welcome: "Welcome",
        subtitle: "Welcome to the largest betting platform in Latin America! We are honored to have you here. This project is part of the evaluative case for (TGLAB) - Foz do Iguaçu - By Pedro Majewski.",
        simpleBet: "Simple Bet",
        betHistory: "Bet History",
        quickHighlights: "Quick Highlights",
        oddsText: "Floating high yield odds",
        openBets: "Open bets in point market",
        betButton: "Bet",
        statsTitle: "Performance Dashboard",
        statsDescription: "Analyze your financial indicators and predictions.",
        totalBalance: "Total Balance Available",
        totalPredictions: "Total Predictions",
        profitNet: "Net Profit / Loss",
        winRate: "Win Rate"
      },
      login: {
        title: "Access Platform",
        subtitle: "Log in or register to place your bets",
        tabLogin: "Sign In",
        tabRegister: "Sign Up",
        namePlaceholder: "Full Name",
        emailPlaceholder: "Email Address",
        passwordPlaceholder: "Password",
        confirmPasswordPlaceholder: "Confirm Password",
        buttonLogin: "Enter Account",
        buttonRegister: "Create Account",
        errorPasswordMismatch: "Passwords do not match!",
        errorForm: "Please fill in all fields correctly.",
        successRegister: "Account created successfully! Logging you in...",
        successLogin: "Logged in successfully! Welcome."
      },
      profile: {
        title: "My Profile",
        balanceLabel: "Available Balance",
        statsTitle: "General Performance",
        predictions: "Predictions",
        rate: "Rate",
        profit: "Profit",
        historyTitle: "Transaction Statement",
        txId: "Transaction ID",
        date: "Date",
        type: "Type",
        value: "Value",
        loading: "Loading statement...",
        noTransactions: "No transactions recorded in this account.",
        txWin: "Win",
        txBet: "Bet",
        txRefund: "Refund",
        prev: "Previous",
        next: "Next",
        pageOf: "Page {{page}} of {{totalPages}}"
      },
      history: {
        title: "Predictions History",
        subtitle: "Track all your completed sports predictions.",
        successCancel: "Bet canceled successfully! The amount has been refunded.",
        errorCancel: "Could not cancel this bet.",
        filterAll: "All",
        filterWins: "Winners",
        filterLosses: "Lost",
        filterCanceled: "Canceled",
        totalRecords: "Records found:",
        loading: "Loading predictions...",
        errorLoading: "Connection error with local database.",
        noBets: "No matching predictions on this page.",
        tableBetId: "Bet ID",
        tableDate: "Date",
        tableValue: "Value",
        tableStatus: "Status",
        tableResult: "Result",
        tableAction: "Action",
        statusWin: "Victory",
        statusLost: "Loss",
        statusCanceled: "Canceled",
        resultRefund: "Refunded",
        actionCancel: "Cancel",
        actionCanceling: "Canceling...",
        prev: "Previous",
        next: "Next",
        pageOf: "Page {{page}} of {{totalPages}}"
      },
      simpleBet: {
        title: "Simple Bet",
        subtitle: "Coin Toss Example (Make a Bet).",
        yourBalance: "Your Balance:",
        minAmountError: "The minimum bet amount is R$ 1.00.",
        insufficientBalance: "Insufficient balance!",
        loginError: "Please login first.",
        winMessage: "🎉 You won! Return: R$ {{amount}}",
        lostMessage: "❌ You lost. Try again!",
        inputLabel: "Prediction Amount (R$)",
        buttonBet: "Toss Coin (Bet)",
        buttonBetting: "Betting..."
      }
    }
  },
  pt: {
    translation: {
      jogador: "Jogador",
      header: {
        home: "Início",
        bet: "Aposta",
        history: "Histórico",
        profile: "Meu Perfil",
        logout: "Sair",
        loginRegister: "Entrar / Cadastrar"
      },
      home: {
        welcome: "Bem-vindo",
        subtitle: "Bem-vindo à maior plataforma de apostas da América Latina! Estamos lisonjeados de ter você por aqui. Esse case faz parte do projeto avaliativo da (TGLAB) - Foz do Iguaçu - Por Pedro Majewski.",
        simpleBet: "Aposta Simples",
        betHistory: "Histórico de Palpites",
        quickHighlights: "Destaques Rápidos",
        oddsText: "Odds flutuantes de alto rendimento",
        openBets: "Apostas abertas em mercado de pontos",
        betButton: "Palpitar",
        statsTitle: "Painel de Desempenho",
        statsDescription: "Analise seus indicadores financeiros e assertividade de palpites.",
        totalBalance: "Saldo Total Disponível",
        totalPredictions: "Total de Palpites",
        profitNet: "Resultado Líquido",
        winRate: "Taxa de Vitória"
      },
      login: {
        title: "Acesso à Plataforma",
        subtitle: "Faça login ou cadastre-se para realizar suas apostas",
        tabLogin: "Entrar",
        tabRegister: "Cadastrar-se",
        namePlaceholder: "Nome Completo",
        emailPlaceholder: "Endereço de E-mail",
        passwordPlaceholder: "Senha de Acesso",
        confirmPasswordPlaceholder: "Confirme a Senha",
        buttonLogin: "Entrar na Conta",
        buttonRegister: "Criar Conta",
        errorPasswordMismatch: "As senhas não conferem!",
        errorForm: "Por favor, preencha todos os campos corretamente.",
        successRegister: "Conta criada com sucesso! Realizando login...",
        successLogin: "Login realizado com sucesso! Bem-vindo."
      },
      profile: {
        title: "Meu Perfil",
        balanceLabel: "Saldo Disponível",
        statsTitle: "Desempenho Geral",
        predictions: "Palpites",
        rate: "Taxa",
        profit: "Lucro",
        historyTitle: "Extrato de Transações",
        txId: "Transação ID",
        date: "Data",
        type: "Tipo",
        value: "Valor",
        loading: "Carregando extrato...",
        noTransactions: "Nenhuma transação registrada nesta conta.",
        txWin: "Vitória",
        txBet: "Aposta",
        txRefund: "Reembolso",
        prev: "Anterior",
        next: "Próxima",
        pageOf: "Página {{page}} de {{totalPages}}"
      },
      history: {
        title: "Histórico de Palpites",
        subtitle: "Acompanhe todas as suas apostas realizadas.",
        successCancel: "Aposta cancelada com sucesso! O valor foi reembolsado.",
        errorCancel: "Não foi possível cancelar esta aposta.",
        filterAll: "Todos",
        filterWins: "Vitoriosos",
        filterLosses: "Perdidos",
        filterCanceled: "Cancelados",
        totalRecords: "Registros encontrados:",
        loading: "Carregando palpites...",
        errorLoading: "Erro de conexão com o banco de dados local.",
        noBets: "Nenhum palpite correspondente nesta página.",
        tableBetId: "Aposta ID",
        tableDate: "Data",
        tableValue: "Valor",
        tableStatus: "Status",
        tableResult: "Resultado",
        tableAction: "Ação",
        statusWin: "Vitória",
        statusLost: "Derrota",
        statusCanceled: "Cancelado",
        resultRefund: "Reembolsado",
        actionCancel: "Cancelar",
        actionCanceling: "Cancelando...",
        prev: "Anterior",
        next: "Próxima",
        pageOf: "Página {{page}} de {{totalPages}}"
      },
      simpleBet: {
        title: "Aposta Simples",
        subtitle: "Exemplo de Aposta para o case (Make a Bet).",
        yourBalance: "Seu Saldo:",
        minAmountError: "O valor mínimo para apostar é R$ 1,00.",
        insufficientBalance: "Saldo insuficiente!",
        loginError: "Por favor, faça login primeiro.",
        winMessage: "🎉 Você ganhou! Retorno: R$ {{amount}}",
        lostMessage: "❌ Você perdeu. Tente novamente!",
        inputLabel: "Valor do Palpite (R$)",
        buttonBet: "Lançar Moeda (Apostar)",
        buttonBetting: "Apostando..."
      }
    }
  }
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('i18nextLng') || 'pt',
    fallbackLng: 'pt',
    interpolation: {
      escapeValue: false
    }
  })

export default i18n
