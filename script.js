const API_URL = 'http://localhost:3000/alunos'; // Verificar se está correto

// Selecionar os elementos do frontend
const alunosList = document.getElementById("alunos-list");
const form = document.getElementById("aluno-form");
const nomeInput = document.getElementById("nome");
const idadeInput = document.getElementById("idade");
const cursoInput = document.getElementById("curso");
const submitButton = form.querySelector("button[type='submit']"); // Botão de envio

let editId = null; // Variável para controlar o modo de edição

// Funções

// Função para criar ou editar um registro
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const dadosAluno = {
        nome: nomeInput.value,
        idade: parseInt(idadeInput.value),
        curso: cursoInput.value,
    };

    try {
        if (editId) {
            // MODO EDIÇÃO: Se editId existe, fazemos um PUT
            await fetch(`${API_URL}/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dadosAluno),
            });

            // Reseta o estado após editar
            editId = null;
            submitButton.textContent = "Adicionar";
            submitButton.classList.remove("modo-edicao");
        } else {
            // MODO CRIAÇÃO: Se não tem editId, fazemos um POST
            await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(dadosAluno),
            });
        }

        // Limpa os campos e recarrega a lista
        nomeInput.value = "";
        idadeInput.value = "";
        cursoInput.value = "";
        carregarAlunos();

    } catch (error) {
        console.error("Erro ao salvar aluno:", error);
    }
});

// Função para listar os registros já criados
async function carregarAlunos() {
    try {
        const res = await fetch(API_URL);
        const alunos = await res.json();

        alunosList.innerHTML = "";

        alunos.forEach(aluno => {
            const li = document.createElement("li");
            // Nota: Verifica se usa '_id' (Mongo padrão) ou 'id' (json-server)
            const id = aluno._id || aluno.id; 
            
            li.innerHTML = `
            <span>${aluno.nome} (${aluno.idade} anos) <br><span class='curso'>${aluno.curso}</span></span>
            <div class="actions">
                <button class="editar" onclick="atualizarAluno('${id}')">Editar</button>
                <button class="excluir" onclick="deletarAluno('${id}')">Excluir</button>
            </div>
            `;
            alunosList.appendChild(li);
        });
    } catch (error) {
        console.error("Erro ao carregar alunos:", error);
    }
}

// Função para apagar um registro
async function deletarAluno(id) {
    let text = "Deseja realmente apagar o registro?";

    if (confirm(text) == true) {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });
            carregarAlunos();
        } catch (error) {
            console.error("Erro ao deletar:", error);
        }
    }
}

// Função para preparar a atualização de um registro
async function atualizarAluno(id) {
    try {
        const res = await fetch(`${API_URL}/${id}`);
        const aluno = await res.json();
        
        // Preenche o formulário com os dados atuais
        nomeInput.value = aluno.nome;
        idadeInput.value = aluno.idade;
        cursoInput.value = aluno.curso;
        
        // Ajusta o ambiente para modo de edição
        editId = id;
        submitButton.textContent = "Atualizar";
        submitButton.classList.add("modo-edicao"); // Opcional: para estilizar via CSS
        
    } catch (error) {
        console.error("Erro ao buscar dados do aluno:", error);
    }
}

// Chamar a função para listar os alunos ao carregar a página
carregarAlunos();