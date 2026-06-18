let nota = [10,6.5,3,9,8]
for (i = 0; i < nota.length; i++){
    if (nota[i] < 6.5){
        console.log("Existe nota abaixo da média")
    }else if (nota[i] > 6 && i == nota.length){
        console.log("Todas as notas estão boas")
    }
}