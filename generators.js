const RPG = (function() {
    
    const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const getRandomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

    //GERADOR DE NOMES
    function gerarNome() {
        const prefixos = ["Ara", "Bel", "Cal", "Dor", "Eli", "Fen", "Gal", "Hal", "Ith", "Jar", "Kel", "Lun", "Mor", "Nim", "Orr", "Pax", "Quin", "Ryn", "Syl", "Tor", "Ael", "Bren", "Cy", "Drak", "Elas", "Fael", "Glim", "Hark", "Isen", "Jath", "Kael", "Lyr", "Myr", "Nith", "Oth", "Pha", "Rhys", "Sio", "Thal", "Val"];
        const conectores = ["aen", "bar", "cor", "dan", "el", "far", "gar", "hal", "il", "jor", "kal", "lor", "mar", "nor", "or", "par", "qir", "ran", "sar", "tor", "as", "eth", "in", "yv", "dra", "lio", "mal", "wyn", "aeth", "rion", "und", "vel", "zyl", "en", "ul", "ith", "aer", "ast", "cyn", "dar"];
        const sufixos = ["dor", "fin", "gorn", "hal", "ion", "jar", "kas", "lin", "mor", "nor", "or", "ras", "sin", "tor", "us", "vor", "wyn", "xil", "yra", "zen", "dan", "eth", "mir", "os", "wen", "vir", "a", "us", "el", "ith", "an", "lor", "nis", "ax", "ys", "ael", "und", "ius", "ia", "en"];
        
        const p1 = getRandomElement(prefixos);
        const c1 = Math.random() < 0.1 ? getRandomElement(conectores) : "";
        const s1 = getRandomElement(sufixos);

        const p2 = getRandomElement(prefixos);
        const c2 = Math.random() < 0.2 ? getRandomElement(conectores) : "";
        const s2 = getRandomElement(sufixos);

        return `${p1}${c1}${s1} ${p2}${c2}${s2}`;
    }

    //GERADOR DE MONSTROS
    function gerarMonstro() {
        const criaturasBase = ["Grifo", "Goblin", "Dragão Vermelho Jovem", "Esqueleto Guerreiro", "Zumbi", "Lobisomem", "Vampiro Nobre", "Cubo Gelatinoso", "Bandido", "Slime", "Harpia", "Gigante das Colinas", "Elemental do Fogo", "Fantasma", "Gárgula", "Sereia", "Orc", "Troll", "Manticora", "Lich", "Anão (Corrompido)", "Fada Maligna", "Gnomo Recluso", "Cultista Fanático", "Homem-Rato", "Ciclope", "Doppelgänger", "Serpente Marinha", "Aranha Gigante", "Demônio Menor", "Diabo Menor", "Kobold", "Espectro", "Tatu-bola Gigante", "Morcego Gigante", "Golem de Pedra", "Hidra", "Kraken", "Dragão", "Demônio"];
        const tracosUnicos = ["que só ataca quem carrega prata", "que é mestre em disfarces", "que só se comunica através de rimas ruins", "que chora diamantes", "que tem medo de fogo", "cujo toque reverte a idade das vítimas", "que é obcecado por colecionar meias perdidas", "que só pode ser ferido por madeira de árvores frutíferas", "que troca de cor para combinar com o humor", "que tem fraqueza por música folclórica", "que ataca apenas na Lua Nova", "que rouba memória de curto prazo", "que só ataca costas", "que exige cortesia", "que se desintegra ao ouvir seu nome", "que é um chef frustrado", "que só ataca mentirosos", "que não voa molhado", "que fala a verdade absoluta", "que convoca sapos", "que tenta 'salvar' as vítimas", "que só ataca no escuro", "feito de vidro frágil", "cujo grito liquifaz metal", "que usa ilusões fofas", "que só ataca na chuva", "que move objetos azuis com a mente", "que carrega chave de prisão divina", "que tem medo de espelhos", "que manipula sombras"];
        
        return `${getRandomElement(criaturasBase)} ${getRandomElement(tracosUnicos)}.`;
    }

    //GERADOR DE NPC
    function gerarNPC() {
        const ocupacoes = ["Cartógrafo", "Mercenário", "Estudioso", "Padeiro", "Caçador de Recompensas", "Guarda", "Herbalista", "Açougueiro", "Ferreiro", "Cantor", "Bibliotecário", "Cultista", "Líder de Guilda", "Nobre Exilado", "Adivinho", "Cervejeiro", "Trovador", "Coveiro", "Alfaiate", "Escrivão", "Domador", "Arqueólogo", "Mendigo", "Cozinheiro", "Joalheiro", "Armeiro", "Vidente", "Professor", "Marinheiro", "Caixeiro Viajante", "Duelista", "Organizador", "Guia", "Pescador", "Artista", "Curandeiro", "Criador de Mascotes", "Guardião", "Alquimista", "Espião"];
        const personalidades = ["Arrogante", "Otimista", "Reservado", "Cético", "Impaciente", "Maternal", "Falante", "Curioso", "Paranoico", "Honesto", "Dissimulado", "Melancólico", "Zombeteiro", "Sedutor", "Medroso", "Obsessivo", "Ingênuo", "Irritadiço", "Calmo", "Fiel", "Amargurado", "Grosseiro", "Perfeccionista", "Narcisista", "Sábio", "Teimoso", "Sonhador", "Pragmático", "Aventureiro", "Cínico", "Generoso", "Tímido", "Líder", "Brincalhão", "Vingativo", "Leal", "Desconfiado", "Romântico", "Procrastinador", "Realista", "Idealista", "Solitário", "Comediante", "Dramático", "Impulsivo", "Paciente", "Teatral", "Cauteloso", "Agressivo", "Diplomático"];
        const objetivos = ["Procura item perdido", "Quer promoção", "Fugindo da lei", "Vingança comercial", "Precisa de dinheiro", "Provar teoria", "Cura para doença", "Roubar joia", "Encontrar amor", "Agente duplo", "Proteger segredo", "Novo comércio", "Pagar dívida", "Investigar morte", "Desertar", "Sabotar rival", "Comprar fazenda", "Imortalidade", "Missão divina", "Anonimato", "Resgatar pet", "Reconhecimento familiar", "Infiltrar sociedade", "Aprender feitiço", "Redenção", "Ser herói", "Achar mentor", "Achar lar", "Tesouro lendário", "Aventura", "Origem", "Salvar ente querido", "Ser o melhor", "Artefato de poder", "Vingança antiga", "Evitar casamento", "Provar inocência", "Proteger vila"];
        const peculiaridades = ["Cicatriz de queimadura", "Roupas brilhantes", "Sotaque estranho", "Masca palito", "Heterocromia", "Manca", "Tosse discreta", "Óculos grossos", "Sem sobrancelhas", "Dente de ouro", "Aparência jovem", "Voz sussurrada", "Carrega objeto", "Orelhas pontudas", "Dedos longos", "Cheira a especiarias", "Tatuagem tribal", "Rosto escondido", "Movimentos rápidos", "Roupa imaculada", "Sem contato visual", "Mecha colorida", "Usa luvas", "Risada alta", "Fala sozinho", "Marca de nascença", "Joias estranhas", "Rói unhas", "Pele incomum", "Cheiro forte", "Fala em rimas", "Olhar penetrante", "Descalço", "Risada guincho", "Sempre com fome", "Desajeitado", "Cantarola", "Maquiagem exótica"];

        return {
            Nome: gerarNome(),
            Ocupacao: getRandomElement(ocupacoes),
            Personalidade: getRandomElement(personalidades),
            Motivacao: getRandomElement(objetivos),
            Peculiaridade: getRandomElement(peculiaridades)
        };
    }

    //GERADOR DE AVENTURA
    function gerarAventura() {
        const locais = ["uma floresta sombria", "uma masmorra antiga", "uma cidade abandonada", "um castelo em ruínas", "uma montanha gelada", "um deserto escaldante", "uma ilha misteriosa", "um templo perdido", "uma caverna profunda", "um pântano traiçoeiro", "uma vila pacífica", "um forte militar", "uma torre arcana", "um navio pirata", "um mercado movimentado", "uma planície vasta", "um vale escondido", "uma cripta assombrada", "um laboratório secreto", "uma arena de gladiadores", "um bosque encantado"];
        const objetivos = ["recuperar um artefato mágico", "resgatar um prisioneiro", "derrotar um monstro aterrorizante", "explorar uma área desconhecida", "proteger uma vila de invasores", "descobrir um segredo antigo", "encontrar um tesouro escondido", "investigar desaparecimentos", "negociar com tribo hostil", "desvendar conspiração", "recuperar item roubado", "eliminar ameaça", "guiar refugiados", "destruir objeto amaldiçoado", "salvar líder", "explorar ruínas", "capturar fora-da-lei", "proteger caravana", "descobrir fonte de praga", "recuperar grimório"];
        const antagonistas = ["um dragão furioso", "um necromante poderoso", "um exército de goblins", "um culto maligno", "um lorde tirano", "uma criatura lendária", "um ladrão astuto", "um assassino silencioso", "um mago corrompido", "um guerreiro renegado", "um demônio sedento", "um bando de orcs", "um fantasma vingativo", "um monstro marinho", "um feiticeiro louco", "um caçador implacável", "um espírito ancestral", "um bandido cruel", "um gigante destruidor", "um traidor"];
        const recompensas = ["uma fortuna em ouro", "um item mágico raro", "o favor de uma divindade", "território para colonizar", "conhecimento proibido", "alianças políticas", "poderosos aliados", "uma posição de liderança", "tesouros antigos", "a gratidão de um povo", "um título nobre", "uma arma lendária", "um artefato místico", "segredos de uma guilda", "uma relíquia sagrada", "recursos valiosos", "uma propriedade", "direito de governar", "bênção mágica", "respeito de cavaleiros"];

        return `Sua missão é ${getRandomElement(objetivos)} em ${getRandomElement(locais)}, enfrentando ${getRandomElement(antagonistas)}. A recompensa será ${getRandomElement(recompensas)}.`;
    }

    //GERADOR DE LOCAL
    function gerarLocal() {
        const locaisData = {
            "Taverna": {
                tracos: ["Cheiro de álcool e pólvora", "Música exótica", "Arquitetura torta", "Fogão central", "Piso pegajoso", "Palco improvisado", "Canto escuro suspeito", "Troféus de caça", "Balcão gasto", "Risadas e brigas", "Gato gordo", "Bebedor solitário", "Aventureiros barulhentos"],
                npcs: ["Dono ex-mercenário", "Cantora hipnotizante", "Estalajadeiro jovial", "Boticário sombrio", "Vendedor de Histórias", "Guerreiro brigão", "Ladra sorrateira", "Bardo encantador", "Cozinheiro famoso", "Jogador charmoso"]
            },
            "Mercado": {
                tracos: ["Nuvem de incenso", "Gritos de anunciantes", "Pátio de templo antigo", "Cheiro de frutas e peixe", "Chão de terra", "Barracas coloridas", "Labirinto de corredores", "Moedas tilintando", "Músicos de rua", "Vendedor de comida exótica", "Contador de histórias", "Mercadores estrangeiros", "Ferreiro ao vivo", "Alquimista", "Cartomante", "Ladrões disfarçados", "Artista de rua", "Animais exóticos"],
                npcs: ["Perfumista espião", "Ferreiro bondoso", "Sábio informante", "Trovador distração", "Contador obsessivo", "Vendedor alegre", "Alquimista misterioso", "Espião elegante"]
            },
            "Biblioteca Antiga": {
                tracos: ["Frio e névoa no chão", "Cheiro de mofo e cera", "Livros caóticos", "Ruído branco", "Prateleiras infinitas", "Esferas de luz", "Sussurros fantasmas", "Gôndolas enferrujadas", "Geometria impossível", "Poeira viva", "Livros acorrentados", "Relógios parados", "Gravidade variável", "Páginas virando sozinhas", "Prateleiras curvas", "Sala de mapas de areia", "Cheiro de mar", "Luz muda de cor", "Escadaria infinita", "Estátua que observa"],
                npcs: ["Guardião cego", "Monge restaurador", "Rato de biblioteca", "Mago astrólogo", "Fantasma leitor", "Escrivão medroso", "Bibliotecário hostil"]
            }
        };

        const tipo = getRandomElement(Object.keys(locaisData));
        const dados = locaisData[tipo];
        const substantivos = ["Cálice", "Dragão", "Gnomo", "Escudo", "Espada", "Torre", "Estrela", "Sombra", "Chama", "Montanha", "Coroa", "Vento"];
        const adjetivos = ["Quebrado", "Eterno", "Místico", "Proibido", "Sombrio", "Radiante", "Sagrado", "Venenoso", "Gelado", "Flamejante", "Silencioso", "Dourado"];
        const nomeLocal = `O(A) ${getRandomElement(substantivos)} ${getRandomElement(adjetivos)}`;

        return {
            Tipo: tipo,
            Nome_do_Estabelecimento: nomeLocal,
            Atmosfera: getRandomElement(dados.tracos),
            NPC_Chave: `${gerarNome()} (${getRandomElement(dados.npcs)})`
        };
    }

    //GERADOR DE MASMORRA
    function gerarMasmorra() {
        const temas = {
            "Tumba Antiga": { ameaca: "Mortos-Vivos", inimigos: ["Esqueletos", "Zumbis", "Múmias", "Aparições", "Golems de Osso", "Cavaleiros Fantasmas"], tesouro: ["Coração Mágico", "Fórmula de Imortalidade", "Coroa Sombria", "Sarcófago Rico", "Espada Lendária"] },
            "Laboratório Abandonado": { ameaca: "Constructos", inimigos: ["Gelatinas", "Homúnculos", "Gárgulas", "Autômatos", "Elementais", "Quimeras"], tesouro: ["Experimento Vivo", "Fórmula Mestra", "Manual de Golem", "Solvente Universal", "Varinha Elemental"] },
            "Prisão de Cultistas": { ameaca: "Fanáticos", inimigos: ["Cultistas", "Diabos Menores", "Súcubos", "Lobisomens", "Demônios", "Bruxos"], tesouro: ["Prisioneiro Chave", "Grimório Proibido", "Ídolo Profano", "Mapa do Covil", "Adaga Ritual"] },
            "Templo Profanado": { ameaca: "Bestas", inimigos: ["Cobras Gigantes", "Hidras", "Basiliscos", "Sacerdotes Hereges", "Gárgulas", "Quimeras"], tesouro: ["Fragmento Divino", "Cálice de Sangue", "Relíquia Antiga", "Armadura de Dragão", "Espada Abençoada"] },
            "Caverna Natural": { ameaca: "Natureza", inimigos: ["Aranhas", "Ursos-Coruja", "Trolls", "Minotauros", "Drakes", "Goblins"], tesouro: ["Veio de Mithril", "Gema Elemental", "Portal Subterrâneo", "Baú de Minerador", "Machado Enorme"] }
        };

        const temaKey = getRandomElement(Object.keys(temas));
        const dados = temas[temaKey];

        return {
            Tema: temaKey,
            Ameaca_Principal: dados.ameaca,
            Inimigo_Comum: getRandomElement(dados.inimigos),
            Tesouro_Secreto: getRandomElement(dados.tesouro)
        };
    }

    //GERADOR DE MISSÃO
    function gerarMissao() {
        const tipo = getRandomElement(["Hostil", "Coleta", "Diplomacia"]);
        
        if (tipo === "Hostil") {
            const acoes = ["Eliminar", "Capturar", "Exterminar", "Emboscar", "Derrotar", "Caçar"];
            const alvos = ["o Líder dos Bandidos", "um Necromante", "uma Matriarca Vampira", "um Dragão Jovem", "o Rei Goblin", "um Troll da Ponte", "um Lich", "um Bruxo Renegado"];
            return `Ordem de Combate: ${getRandomElement(acoes)} ${getRandomElement(alvos)}.`;
        } else if (tipo === "Coleta") {
            const itens = ["Raízes de Mandrágora", "Cristais de Mana", "Escamas de Dragão", "Sangue de Vampiro", "Pó de Fada", "Minério Estelar", "Cogumelos Brilhantes"];
            return `Requisição: Coletar ${getRandomInt(5, 20)} unidades de ${getRandomElement(itens)}.`;
        } else {
            const acoes = ["Proteger", "Escoltar", "Entregar carta a", "Resgatar", "Encontrar", "Negociar com"];
            const alvos = ["a Princesa", "o Embaixador", "o Mercador", "o Herdeiro Perdido", "o Sábio da Montanha", "o Espião Real"];
            return `Tarefa Especial: ${getRandomElement(acoes)} ${getRandomElement(alvos)}.`;
        }
    }

    //GERADOR DE ENCONTRO
    function gerarEncontro() {
        const encontros = {
            Pessoas: ["Viajante misterioso com aviso.", "Peregrinos feridos pedindo ajuda.", "Mercador de itens raros.", "Batedor avisa que estão sendo seguidos.", "Caçadores presos na própria armadilha.", "Crianças vendendo flores.", "Artista itinerante.", "Caçador de recompensas procurando alguém do grupo.", "Eremita com profecias.", "Patrulha de soldados.", "Nobre perdido.", "Refugiados fugindo.", "Bardo querendo trocar histórias.", "Exploradores mapeando.", "Sacerdote abençoando.", "Mineiros com rumores."],
            Fenomenos: ["Céu muda de cor.", "Chuva de meteoros.", "Caminho muda de lugar.", "Silêncio absoluto.", "Tremor de terra sem causa.", "Brilho distante que some.", "Tempo passa diferente.", "Arco-íris duplo sem chuva.", "Aurora boreal incomum.", "Nevoeiro denso.", "Planta luminosa.", "Som hipnótico.", "Pegadas que somem.", "Tempestade súbita.", "Lago com reflexos errados.", "Vento com sussurros."],
            Situacoes: ["Briga entre facções.", "Ritual abandonado.", "Criatura presa em armadilha.", "Baú vigiado por animal.", "Incêndio na mata.", "Acampamento abandonado com luta.", "Personagem adoece.", "Caminho bloqueado.", "Mensageiro urgente.", "Local sagrado tabu.", "NPC reconhece alguém do grupo.", "Animal ferido.", "Acusação de crime falso.", "Objeto emitindo energia.", "NPC com missão tentadora.", "Solo estranhamente fértil/infértil."]
        };
        const cat = getRandomElement(Object.keys(encontros));
        return { categoria: cat, descricao: getRandomElement(encontros[cat]) };
    }

    //GERADOR DE CIDADE
    function gerarCidade() {
        const tamanhos = ["Vilarejo", "Vila", "Cidade Murada", "Porto", "Metrópole", "Capital", "Cidade-Estado"];
        const riquezas = ["Agricultura", "Mineração", "Comércio", "Pecuária", "Artesanato", "Magia", "Turismo", "Pesca", "Indústria", "Religião", "Militar"];
        const governos = ["Monarquia", "Oligarquia", "Teocracia", "Democracia", "Ditadura", "Anarquia", "Feudo", "Magocracia"];
        const problemas = ["Peste", "Corrupção", "Seca", "Bandidos", "Guerra Civil", "Fome", "Cultistas", "Recessão", "Monstro", "Heresia", "Greves"];

        return {
            Tamanho: getRandomElement(tamanhos),
            Economia: getRandomElement(riquezas),
            Governo: getRandomElement(governos),
            Problema_Atual: getRandomElement(problemas)
        };
    }

    //GERADOR DE FAMÍLIA
    function gerarFamilia() {
        const sobrenomes = ["Ironwood", "Stormcloak", "Blackwood", "Silverleaf", "Goldheart", "Ravenwing", "Fireforge", "Stonehand"];
        const tracos = ["Exímios Arqueiros", "Mestres na Forja", "Conhecidos por Magia", "Comerciantes Astutos", "Leais ao Rei", "Amaldiçoados"];
        
        const sobrenome = getRandomElement(sobrenomes);
        const traco = getRandomElement(tracos);
        
        const avo = `${gerarNome()} ${sobrenome}`;
        const avoa = `${gerarNome()} (Matriarca)`;
        
        const pai = `${gerarNome()} ${sobrenome}`;
        const mae = `${gerarNome()} (Esposa)`;
        
        const filho1 = `${gerarNome()} ${sobrenome}`;
        const filho2 = `${gerarNome()} ${sobrenome}`;

        return `FAMÍLIA ${sobrenome.toUpperCase()}
Traço: ${traco}

Geração 1 (Fundadores):
- ${avo} e ${avoa}

Geração 2:
- ${pai} (Filho dos fundadores), casado com ${mae}.

Geração 3 (Atuais):
- ${filho1} (22 anos)
- ${filho2} (19 anos)`;
    }
    return {
        gerarNome,
        gerarMonstro,
        gerarNPC,
        gerarAventura,
        gerarLocal,
        gerarMasmorra,
        gerarMissao,
        gerarEncontro,
        gerarCidade,
        gerarFamilia
    };

})();