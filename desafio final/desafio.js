let produtos = ["pastel","suco","salgado","guarana","esfirra"]
for (i = 0; i < produtos.length; i++){
    console.log(produtos[i])
}
produtos.push("Energético")
produtos.shift()
produtos[3] = "água"
console.log(produtos)
console.log(produtos.length)

for (g = 0; g < produtos.length; g++){
    if (produtos[g] == "esfirra"){
        console.log ("produto encontrado")
    }else if (g !== 'esfirra' && g == produtos.length){
        console.log ("produto não encontrado")
    }
}