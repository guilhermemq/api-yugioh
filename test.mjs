// Testes nativos usando Global Fetch (Node 18+)

const BASE_URL = 'http://localhost:3000/api';

async function runTests() {
    console.log('🚀 Iniciando Testes de Integração...\n');

    try {
        // 1. Teste GET (Listar Monstros)
        console.log('--- Testando GET /api/monstros ---');
        const getRes = await fetch(`${BASE_URL}/monstros`);
        const monstros = await getRes.json();
        console.log(`Sucesso: Recuperados ${monstros.length} monstros.`);

        // 2. Teste POST (Adicionar Monstro)
        console.log('\n--- Testando POST /api/monstros ---');
        const novoMonstro = {
            nome: "Exodia, o Proibido",
            ataque: 1000,
            defesa: 1000,
            tipo: "Mago/Efeito",
            elemento: "Trevas",
            nivel: 3,
            efeito: "Se você tiver todas as 5 partes no braço/mão, você vence o duelo."
        };
        const postRes = await fetch(`${BASE_URL}/monstros`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoMonstro)
        });
        const monstroCriado = await postRes.json();
        console.log(`Sucesso: Criado monstro ID ${monstroCriado.id} - ${monstroCriado.nome}`);

        // 3. Teste DELETE (Remover Monstro criado)
        console.log(`\n--- Testando DELETE /api/monstros/${monstroCriado.id} ---`);
        const delRes = await fetch(`${BASE_URL}/monstros/${monstroCriado.id}`, { method: 'DELETE' });
        if (delRes.status === 24) { // Algumas versões do express podem retornar 204
             console.log(`Sucesso: Monstro ${monstroCriado.id} removido.`);
        } else if (delRes.status === 204) {
             console.log(`Sucesso: Monstro ${monstroCriado.id} removido.`);
        }

        // 4. Teste GET Magias
        console.log('\n--- Testando GET /api/magias ---');
        const magiasRes = await fetch(`${BASE_URL}/magias`);
        const magias = await magiasRes.json();
        console.log(`Sucesso: Recuperadas ${magias.length} magias.`);

        console.log('\n✅ Todos os testes concluídos com sucesso!');
    } catch (error) {
        console.error('\n❌ Erro nos testes:', error.message);
    }
}

// Nota: O servidor precisa estar rodando para este teste funcionar.
runTests();
