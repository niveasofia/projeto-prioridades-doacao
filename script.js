var dadosLista = [];

const salvarDados = () =>
{
    let hospital = document.getElementById('hospital').value;
    let tipo = document.getElementById('tipo').value;
    let urgencia = document.getElementById('urgencia').value;

    if(hospital && tipo && urgencia)
    {
        let novoPedido =
        {
            hospital: hospital,
            tipo: tipo,
            urgencia: urgencia
        };

        dadosLista.push(novoPedido);
        console.log(dadosLista);

        criarLista();

        document.getElementById('hospital').value = "";
        document.getElementById('tipo').value = "";
        document.getElementById('urgencia').value = "";
    }
    else
    {
        alert("Por favor, preencher todos os campos!");
    }
}

const criarLista = () =>
{
    let tabela = document.getElementById('tabela').innerHTML = "<tr> <th>Nome do Hospital</th> <th>Tipo Sanguíneo</th> <th>Nível de Urgência</th> <th>Ações</th> </tr> ";
    for(let i = 0; i <= (dadosLista.length - 1); i ++)
    {
        let corUrgencia = "";
        if(dadosLista[i].urgencia === 'critico' || dadosLista[i].urgencia === 'Critico')
        {
            corUrgencia = "table-danger";
        }

        tabela += `<tr class='${corUrgencia}'> 
                   <td>${dadosLista[i].hospital}</td> 
                   <td>${dadosLista[i].tipo}</td> 
                   <td>${dadosLista[i].urgencia}</td> 
                <td> <button class='btn btn-success' onclick='editarPedido(this.parentNode.parentNode.rowIndex)'>Editar</button>
                <button class='btn btn-danger' onclick='excluirPedido(this.parentNode.parentNode.rowIndex)'>Excluir</button> </td></tr>`;
        document.getElementById('tabela').innerHTML = tabela;
    }
}

let editarPedido = (i) =>
{
    document.getElementById('hospital').value = dadosLista[(i - 1)].hospital;
    document.getElementById('tipo').value = dadosLista[(i - 1)].tipo;
    document.getElementById('urgencia').value = dadosLista[(i - 1)].urgencia;

    dadosLista.splice((i - 1), 1);
    criarLista();
}

let excluirPedido = (i) =>
{
    dadosLista.splice((i - 1), 1); //exclui do array
    document.getElementById('tabela').deleteRow(i);
    criarLista();
}