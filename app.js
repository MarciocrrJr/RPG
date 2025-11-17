async function saveCampaign() {

    if (!currentUser) {
        alert("Sessão expirada. Faça login novamente.");
        window.location.href = 'login.html';
        return;
    }

    const id = document.getElementById('campaign-id').value;
    const title = document.getElementById('title').value;
    const system = document.getElementById('system').value;
    const description = document.getElementById('description').value;

    if (!title || !system) return alert("O título e o sistema são obrigatórios, Mestre.");

    const payload = {
        title,
        system,
        description,
        user_id: currentUser.id
    };

    let error;

    if (id) {
        const response = await supabaseClient
            .from('campanha')
            .update(payload)
            .eq('id', id); 
        error = response.error;
    } else {
        const response = await supabaseClient
            .from('campanha')
            .insert([payload]);
        error = response.error;
    }

    if (error) {
        alert("Erro ao salvar: " + error.message);
    } else {
        resetForm();
        fetchCampaigns();
    }
}

async function fetchCampaigns() {
    const listElement = document.getElementById('campaign-list');
    listElement.innerHTML = '<div class="text-center text-slate-500"><i class="ph ph-spinner animate-spin text-2xl"></i></div>';

    const { data, error } = await supabaseClient
        .from('campanha')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        listElement.innerHTML = `<p class="text-red-400">Erro ao carregar: ${error.message}</p>`;
        return;
    }

    renderList(data);
}

async function deleteCampaign(id) {
    if (!confirm("Tem certeza que deseja banir esta campanha para o vazio?")) return;

    const { error } = await supabaseClient
        .from('campanha')
        .delete()
        .eq('id', id);

    if (error) alert("Erro ao deletar: " + error.message);
    else fetchCampaigns();
}

function editCampaign(id, title, system, description) {
    document.getElementById('campaign-id').value = id;
    document.getElementById('title').value = title;
    document.getElementById('system').value = system;
    document.getElementById('description').value = description;

    document.getElementById('form-title').innerText = "Editar Aventura";
    document.getElementById('btn-save').innerText = "Atualizar";
    document.getElementById('btn-cancel').classList.remove('hidden');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderList(campanha) {
    const listElement = document.getElementById('campaign-list');
    listElement.innerHTML = '';

    if (!campanha || campanha.length === 0) {
        listElement.innerHTML = `
            <div class="text-center p-8 border border-dashed border-slate-700 rounded-lg">
                <p class="text-slate-500">Nenhuma campanha encontrada no grimório.</p>
            </div>`;
        return;
    }

    campanha.forEach(camp => {
        const safeDesc = camp.description ? camp.description.replace(/"/g, '&quot;').replace(/`/g, '\\`') : '';
        const safeTitle = camp.title.replace(/"/g, '&quot;');
        const safeSystem = camp.system.replace(/"/g, '&quot;');

        const card = document.createElement('div');
        card.className = 'bg-slate-800 p-5 rounded-lg border border-slate-700 hover:border-purple-500 transition shadow-lg';
        card.innerHTML = `
            <div class="flex justify-between items-start mb-2">
                <div>
                    <h4 class="text-xl font-bold text-purple-300">${camp.title}</h4>
                    <span class="text-xs bg-slate-700 px-2 py-1 rounded text-slate-300 uppercase tracking-wider">${camp.system}</span>
                </div>
                <div class="flex gap-3">
                    <button onclick="editCampaign('${camp.id}', '${safeTitle}', '${safeSystem}', \`${safeDesc}\`)" class="btn-edit" title="Editar">
                        <i class="ph ph-pencil-simple text-xl"></i>
                    </button>
                    <button onclick="deleteCampaign('${camp.id}')" class="btn-danger" title="Excluir">
                        <i class="ph ph-trash text-xl"></i>
                    </button>
                </div>
            </div>
            <p class="text-slate-400 text-sm mt-3 whitespace-pre-wrap">${camp.description || 'Sem descrição...'}</p>
        `;
        listElement.appendChild(card);
    });
}

function resetForm() {
    document.getElementById('campaign-id').value = '';
    document.getElementById('title').value = '';
    document.getElementById('system').value = '';
    document.getElementById('description').value = '';
    
    document.getElementById('form-title').innerText = "Nova Aventura";
    document.getElementById('btn-save').innerText = "Salvar";
    document.getElementById('btn-cancel').classList.add('hidden');
}