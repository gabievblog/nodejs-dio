const player1 = {
    name: "Mario",
    velocity: 4,
    ability: 3,
    power: 3,
    score: 0, 
};

const player2 = {
    name: "Peach",
    velocity: 3,
    ability: 4,
    power: 2,
    score: 0, 
};

const player3 = {
    name: "Yoshi",
    velocity: 2,
    ability: 4,
    power: 3,
    score: 0, 
};

const player4 = {
    name: "Bowser",
    velocity: 5,
    ability: 2,
    power: 5,
    score: 0, 
};

const player5 = {
    name: "Luigi",
    velocity: 3,
    ability: 4,
    power: 4,
    score: 0, 
};

const player6 = {
    name: "Donkey Kong",
    velocity: 2,
    ability: 2,
    power: 5,
    score: 0, 
};

// array com todos os jogadores
const players = [player1, player2, player3, player4, player5, player6];

async function rollDice(){
    return Math.floor(Math.random() * 6) + 1; // gera um número aleatório entre 1 e 6
}

async function getRandomBlock(){
    let random = Math.random();
    let result;

    switch (true) {
        case random < 0.33:
            result = "Reta";
            break;
        case random < 0.66:
            result = "Curva";
            break;
        default:
            result = "Confronto";
            break;
    }
    return result;
}

// função para selecionar dois players aleatórios
async function getRandomPlayer(){
    let player1Random = players[Math.floor(Math.random() * players.length)];
    let player2Random = players[Math.floor(Math.random() * players.length)];

    // garantir que os dois jogadores sejam diferentes
    while (player1Random === player2Random) {
        player2Random = players[Math.floor(Math.random() * players.length)];
    }
    
    return {player1Random, player2Random};
}

async function logRollResult(characterName, block, diceResult, attribute){
    console.log(`${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${diceResult + attribute} \n`);
}

async function playRaceEngine(character1, character2){
    for (let round = 1; round <= 5; round ++){
        console.log(`🔄 Rodada ${round} \n`);
        
        // sortear bloco
        let block = await getRandomBlock(); // espera a função de sorteio do bloco ser concluída para poder ser executada
        console.log(`Bloco sorteado: ${block} \n`);

        // rolar os dados
        let diceResult1 = await rollDice();
        let diceResult2 = await rollDice();

        // teste de habilidade
        let finalTestSkill1 = 0;
        let finalTestSkill2 = 0;

        if (block === "Reta"){
            finalTestSkill1 = diceResult1 + character1.velocity;
            finalTestSkill2 = diceResult2 + character2.velocity;

            await logRollResult(
                character1.name, 
                "velocity", 
                diceResult1, 
                character1.velocity
            );

            await logRollResult(
                character2.name, 
                "velocity", 
                diceResult2, 
                character2.velocity
            );

        } 
        
        if (block === "Curva"){
            finalTestSkill1 = diceResult1 + character1.ability;
            finalTestSkill2 = diceResult2 + character2.ability;

            
            await logRollResult(
                character1.name, 
                "ability", 
                diceResult1, 
                character1.ability
            );
            
            await logRollResult(
                character2.name, 
                "ability", 
                diceResult2, 
                character2.ability
            );

        } 
        
        if (block === "Confronto"){
            let powerResult1 = diceResult1 + character1.power;
            let powerResult2 = diceResult2 + character2.power;

            console.log(`${character1.name} confrontou com ${character2.name}!🥊`);

            await logRollResult(
                character1.name, 
                "power", 
                diceResult1, 
                character1.power
            );

            await logRollResult(
                character2.name, 
                "power", 
                diceResult2, 
                character2.power
            );

            character2.score -= powerResult1 > powerResult2 && character2.score > 0 ? 1 : 0; // jogador 1 ganha a rodada, jogador 2 perde um ponto se tiver pontos para perder
            character1.score -= powerResult2 > powerResult1 && character1.score > 0 ? 1 : 0; 

            console.log(powerResult1 === powerResult2 ? "Confronto empatado! Ninguém ganha ou perde pontos. \n" : "");
            
            // if(powerResult1 > powerResult2){
            //     if (character2.score > 0){ // só pode perder pontos se tiver pontos para perder
            //         character2.score--; // jogador 1 ganha a rodada, jogador 2 perde um ponto
            //     }
            // }
            // if(powerResult2 > powerResult1){
            //     if (character1.score > 0){ 
            //         character1.score--; 
            //     }
            // }
            // if(powerResult1 === powerResult2){
            //     console.log("Empate no confronto! Ninguém ganha ou perde pontos. \n");
            // }
        }

        // verificando o vencedor da rodada
        if (finalTestSkill1 > finalTestSkill2){
            console.log(`${character1.name} marcou um ponto!`);
            character1.score++;
        } else if (finalTestSkill2 > finalTestSkill1){
            console.log(`${character2.name} marcou um ponto!`);
            character2.score++;
        }

        console.log('----------------------------------- \n');
    }
}

// função autoinvocada para iniciar o jogo
(async function main(){
    const {player1Random, player2Random} = await getRandomPlayer(); // espera a função de sorteio dos jogadores ser concluída para poder ser executada
    
    console.log(`🏁🚨 Corrida entre ${player1Random.name} e ${player2Random.name} começando... \n`);
    
    await playRaceEngine(player1Random, player2Random); // esperando a função de corrida ser concluída para poder ser executada
})();
