function toggleView(isLoggedIn) {
    const authContainer = document.getElementById('auth-container');
    const appContainer = document.getElementById('app-container');
    
    if (isLoggedIn) {
        authContainer.classList.add('hidden');
        appContainer.classList.remove('hidden');
        document.getElementById('user-display').innerText = `Mestre logado: ${currentUser.email}`;
    } else {
        authContainer.classList.remove('hidden');
        appContainer.classList.add('hidden');
    }
}

function showMessage(msg) {
    document.getElementById('auth-message').innerText = msg;
}

async function checkSession() {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
        currentUser = session.user;
        toggleView(true);
        fetchCampaigns(); 
    } else {
        toggleView(false);
    }
}

async function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    showMessage("Conjurando acesso...");

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    
    if (error) showMessage(error.message);
    else {
        currentUser = data.user;
        toggleView(true);
        fetchCampaigns();
    }
}

async function handleSignUp() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const { data, error } = await supabase.auth.signUp({ 
        email, 
        password 
    });
    
    if (error) showMessage(error.message);
    else showMessage("Conta criada! Verifique seu email ou faça login.");
}

async function handleLogout() {
    await supabase.auth.signOut();
    currentUser = null;
    toggleView(false);
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
    showMessage("");
}