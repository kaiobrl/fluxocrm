/**
 * Guarda de Rotas - Verifica se o usuário está logado
 */

async function checkSession() {
    // Verifica a sessão atual no Supabase
    const { data: { session }, error } = await supabaseClient.auth.getSession();

    if (error || !session) {
        // Se não houver sessão, redireciona para o login
        console.log('Acesso negado: Redirecionando para login');
        window.location.href = 'login.html';
    }
}

// Executa a verificação imediatamente ao carregar o script
checkSession();
