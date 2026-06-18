let produtos = ["Pastel", "Suco", "salgado", "Chocolate"];
let buscando = "salgado";
for (i = 0; i < produtos.length; i ++){
    if (produtos[i] === buscando){
        console.log ("Produto encontrado")
    }else if (i > produtos.length && produtos[i] !== buscando){
        console.log ("produto não encotrado")
    }
}
