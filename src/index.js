//declarando jogadores
const jogador1 = {
    Nome: "Mario",
    Velocidade: 4,
    Manobrabilidade: 3,
    Poder: 3,
    Ponto: 0
};
const jogador2 = {
    Nome: "Luigi",
    Velocidade: 3,
    Manobrabilidade: 4,
    Poder: 4,
    Ponto: 0
};
const jogador3 = {
    Nome: "Peach",
    Velocidade: 3,
    Manobrabilidade: 4,
    Poder: 2,
    Ponto: 0
};
const jogador4 = {
    Nome: "Yoshi",
    Velocidade: 2,
    Manobrabilidade: 4,
    Poder: 3,
    Ponto: 0
};
const jogador5 = {
    Nome: "Bowser",
    Velocidade: 5,
    Manobrabilidade: 2,
    Poder: 5,
    Ponto: 0
};
const jogador6 = {
    Nome: "Donkey Kong",
    Velocidade: 2,
    Manobrabilidade: 2,
    Poder: 5,
    Ponto: 0
};

async function rollDice () {
    return Math.floor(Math.random() * 6) + 1;
}

async function getRandomBlock(){
    let random = Math.random();
    let result;

    switch (true){
        case random < 0.33:
            result = "RETA"
            break;
        case random < 0.66:
            result = "CURVA"
            break;
        default:
            result = "CONFRONTO"
    }

    return result;
}

//formulando frase da rodada
async function logRollResult(characterName, block, diceResult, attribute){
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute}`)
}

//lógica do jogo
async function playRaceEngine(character1, character2) {
    for(let round = 1; round <= 5; round++){
        console.log(`⬆️  RODADA ${round} !`);

        let block = await getRandomBlock();
        console.log(`Block: ${block} ‼️`)

        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        let totalTestSkills1 = 0; 
        let totalTestSkills2 = 0; 

        if(block === "RETA"){
            totalTestSkills1 = diceResult1 + character1.Velocidade;
            totalTestSkills2 = diceResult2 + character2.Velocidade;

            await logRollResult(character1.Nome, "Velocidade", diceResult1, character1.Velocidade)
            await logRollResult(character2.Nome, "Velocidade", diceResult2, character2.Velocidade)
        }
        if(block === "CURVA"){
            totalTestSkills1 = diceResult1 + character1.Manobrabilidade;
            totalTestSkills2 = diceResult2 + character2.Manobrabilidade;

            await logRollResult(character1.Nome, "Manobrabilidade", diceResult1, character1.Manobrabilidade)
            await logRollResult(character2.Nome, "Manobrabilidade", diceResult2, character2.Manobrabilidade)
        }
        if(block === "CONFRONTO"){
            let powerResult1 = diceResult1 + character1.Poder
            let powerResult2 = diceResult2 + character2.Poder

            console.log(`🥊 ${character1.Nome} CONFRONTOU com ${character2.Nome}!`)

            await logRollResult(character1.Nome, "Poder", diceResult1, character1.Poder)
            await logRollResult(character2.Nome, "Poder", diceResult2, character2.Poder)

            if(powerResult1 > powerResult2){
                console.log(`✅ ${character1.Nome} venceu o confronto!\n❌ ${character2.Nome} perdeu 1 ponto!`)
                if(character2.Ponto > 0){
                    character2.Ponto--;
                }
            }
            if(powerResult2 > powerResult1){
                console.log(`✅ ${character2.Nome} venceu o confronto!\n❌ ${character1.Nome} perdeu 1 ponto!`)
                if(character1.Ponto > 0){
                    character1.Ponto--;
                }
            }
            if(powerResult1 === powerResult2){
                console.log(`❌ EMPATE! Nenhum jogador perdeu ponto.`)
            }
        }

        if(totalTestSkills1 > totalTestSkills2){
            character1.Ponto++;
            console.log(`✅ Jogador ${character1.Nome} ganhou um ponto!`);
        } else if(totalTestSkills2 > totalTestSkills1){
             character2.Ponto++;
             console.log(`✅ Jogador ${character2.Nome} ganhou um ponto!`);
        }

        console.log("- - - - - - - - - - - - - - - - -")
    }

}

//declarando o vencedor
async function declareWinner(character1, character2){
    console.log(`🚩 RESULTADO FINAL:\n ${character1.Nome}: ${character1.Ponto} ponto(s)!\n ${character2.Nome}: ${character2.Ponto} ponto(s)!`)

    if(character1.Ponto > character2.Ponto){
        console.log(`🎉 ${character1.Nome} GANHOU a corrida! Parabéns! 🏆`)
    } else if(character2.Ponto > character1.Ponto){
        console.log(`🎉 ${character2.Nome} GANHOU a corrida! Parabéns! 🏆`)
    }else console.log("🚧 A corrida terminou em empate!🏁")
}

//main
(async function defaultText() {
    console.log(`🏁⏰ PARTIDA ENTRE ${jogador1.Nome} E ${jogador2.Nome} INICIADA ! \n`);

    await playRaceEngine(jogador1, jogador2)
    await declareWinner(jogador1, jogador2)
})();