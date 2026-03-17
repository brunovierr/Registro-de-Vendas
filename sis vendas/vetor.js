let listaVendas = [];

document.addEventListener('DOMContentLoaded', function() {
    const corpoTabela = document.getElementById('listaValores');
    if (corpoTabela) {
        corpoTabela.innerHTML = '<div class="vazio">Nenhuma venda cadastrada</div>';
    }
});

function atualizarTabela() {
    const corpoTabela = document.getElementById('listaValores');
    const data = new Date();
    const datacadastro = `${data.getDate()}/${data.getMonth() + 1}/${data.getFullYear()} ${data.getHours()}:${data.getMinutes()}:${data.getSeconds()}`;

    corpoTabela.innerHTML = '';


    if (listaVendas.length === 0) {
        corpoTabela.innerHTML = '<div class="vazio">Nenhuma venda cadastrada</div>';
        return;
    }
        listaVendas.forEach((item, index) => {
            const idExibicao = index + 1;
            corpoTabela.innerHTML += `
                    <tr>
                        <td><strong>${idExibicao}</strong></td>
                        <td>${item.nome}</td>
                        <td>R$ ${item.valor.toFixed(2)}</td>
                        <td>10%</td>
                        <td>R$ ${(item.valor * 0.9).toFixed(2)}</td>
                        <td>${datacadastro}</td>
                        <td><button type="button" onclick="removervenda(${index})" class="btn btn-danger">Remover</button>
                    </tr>
                `;
        });
    }


    function removervenda(index) {
        listaVendas.splice(index, 1);
        atualizarTabela();
    }


    function cadastrarVendas() {
        const inputNome = document.getElementById('vendedor');
        const inputValor = document.getElementById('valor');


        console.log(inputNome);
        console.log(inputValor);

        const novoItem = {
            nome: inputNome.value,
            valor: parseFloat(inputValor.value)
        };

        if (novoItem.nome === '' || isNaN(novoItem.valor)) {
            alert('Por favor, preencha todos os campos corretamente!');
            return;
        }

        listaVendas.push(novoItem);

        inputNome.value = '';
        inputValor.value = '';
        inputNome.focus();

        atualizarTabela();
    }

    function limparVendas() {
        if (listaVendas.length === 0) {
            alert('A lista já está vazia!');
            return;
        }

        if (confirm('Deseja realmente limpar todos as vendas?')) {
            listaVendas = [];

            atualizarTabela();
        }
    }

document.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        const btn = document.querySelector("#cadastrar");
        btn.click();
    }
})

atualizarTabela();