/**
 * Lógica de Autenticação com Supabase
 */

document.addEventListener('DOMContentLoaded', () => {
    const authForm = document.getElementById('auth-form');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const authTitle = document.getElementById('auth-title');
    const authSubtitle = document.getElementById('auth-subtitle');
    const submitBtn = document.getElementById('auth-submit-btn');
    const toggleLogin = document.getElementById('toggle-login');
    const toggleSignup = document.getElementById('toggle-signup');
    const footerText = document.getElementById('footer-text');
    const switchLink = document.getElementById('switch-to-signup');

    let isLogin = true;

    // --- INTERFACE ---

    function updateUI() {
        if (isLogin) {
            authTitle.textContent = 'Bem-vindo de volta';
            authSubtitle.textContent = 'Acesse sua conta FlowCRM';
            submitBtn.textContent = 'Entrar';
            toggleLogin.classList.add('active');
            toggleSignup.classList.remove('active');
            footerText.innerHTML = 'Não tem uma conta? <a href="#" id="switch-to-signup">Criar conta</a>';
        } else {
            authTitle.textContent = 'Criar nova conta';
            authSubtitle.textContent = 'Comece a gerenciar seus projetos hoje';
            submitBtn.textContent = 'Cadastrar';
            toggleLogin.classList.remove('active');
            toggleSignup.classList.add('active');
            footerText.innerHTML = 'Já tem uma conta? <a href="#" id="switch-to-login">Fazer login</a>';
        }

        // Reatribui evento ao link dinâmico
        const link = document.getElementById('switch-to-signup') || document.getElementById('switch-to-login');
        if (link) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                isLogin = !isLogin;
                updateUI();
            });
        }
    }

    if (toggleLogin) toggleLogin.addEventListener('click', () => { isLogin = true; updateUI(); });
    if (toggleSignup) toggleSignup.addEventListener('click', () => { isLogin = false; updateUI(); });
    if (switchLink) switchLink.addEventListener('click', (e) => { e.preventDefault(); isLogin = false; updateUI(); });

    // --- LÓGICA SUPABASE ---

    if (authForm) {
        authForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const email = emailInput.value;
            const password = passwordInput.value;

            // Feedback visual de carregamento
            submitBtn.disabled = true;
            submitBtn.textContent = isLogin ? 'Entrando...' : 'Cadastrando...';

            try {
                if (isLogin) {
                    // LOGIN
                    const { data, error } = await supabaseClient.auth.signInWithPassword({
                        email,
                        password,
                    });

                    if (error) throw error;
                    
                    alert('Login realizado com sucesso!');
                    window.location.href = 'index.html';
                } else {
                    // CADASTRO
                    const { data, error } = await supabaseClient.auth.signUp({
                        email,
                        password,
                    });

                    if (error) throw error;

                    alert('Cadastro realizado! Verifique seu e-mail para confirmar a conta.');
                    isLogin = true;
                    updateUI();
                }
            } catch (error) {
                alert('Erro na autenticação: ' + error.message);
                console.error(error);
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = isLogin ? 'Entrar' : 'Cadastrar';
            }
        });
    }

    // --- VERIFICAÇÃO DE SESSÃO ---

    async function checkUser() {
        const { data: { session } } = await supabaseClient.auth.getSession();
        
        // Se já estiver logado e estiver na página de login, redireciona para o dashboard
        if (session && window.location.pathname.includes('login.html')) {
            window.location.href = 'index.html';
        }
    }

    checkUser();
});
