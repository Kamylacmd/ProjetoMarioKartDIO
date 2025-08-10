<b style="font-size: 27px">👾 Desafio de projeto: Mario Kart.JS</b>

<h3 style="font-size: 21px">⚠️ Sobre este projeto</h3>

Este projeto foi desenvolvido com fins **educacionais**, como parte dos estudos realizados através das aulas da plataforma [DIO](https://www.dio.me/).

Todo o conteúdo, estrutura e lógica do projeto são de autoria do professor Felipão. Tudo reproduzido como forma de aprender na prática, codificando.

🔗 Créditos ao professor [Felipão](https://www.dio.me/users/felipe_silva_aguiar047) pelo conhecimento acessível e inspirador! 
##

<br>
<img src="./docs/header.gif" alt="Mario Kart" width="200">

<h3 style="font-size: 24px">📌 OBJETIVO:</h3>
<p>Mario Kart é uma série de jogos de corrida desenvolvida e publicada pela Nintendo. O desafio do projeto será criar uma lógica de um jogo de videogame para simular corridas de Mario Kart, considerando as regras abaixo.</p>

##

<h3 style="font-size: 24px">PLAYERS</h3>
<br>
      <table style="border-collapse: collapse; width: 800px; margin: 0 auto;">
        <tr>
            <td style="border: 1px solid gray; text-align: center;">
                <p>Mario</p>
                <img src="./docs/mario.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px; text-align: left;">
                <p>Velocidade: 4</p>
                <p>Manobrabilidade: 3</p>
                <p>Poder: 3</p>
            </td>
             <td style="border: 1px solid gray; text-align: center;">
                <p>Peach</p>
                <img src="./docs/peach.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px; text-align: left;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 2</p>
            </td>
              <td style="border: 1px solid gray; text-align: center;">
                <p>Yoshi</p>
                <img src="./docs/yoshi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px; text-align: left;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 3</p>
            </td>
        </tr>
        <tr>
            <td style="border: 1px solid gray; text-align: center;">
                <p>Bowser</p>
                <img src="./docs/bowser.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px; text-align: left;">
                <p>Velocidade: 5</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
            <td style="border: 1px solid gray; text-align: center;">
                <p>Luigi</p>
                <img src="./docs/luigi.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px;text-align: left;">
                <p>Velocidade: 3</p>
                <p>Manobrabilidade: 4</p>
                <p>Poder: 4</p>
            </td>
            <td style="border: 1px solid gray; text-align: center;">
                <p>Donkey Kong</p>
                <img src="./docs/dk.gif" alt="Mario Kart" width="60" height="60">
            </td>
            <td style="border: 1px solid gray; padding: 15px; text-align: left;">
                <p>Velocidade: 2</p>
                <p>Manobrabilidade: 2</p>
                <p>Poder: 5</p>
            </td>
        </tr>
    </table>
<br>

##

<h3 style="font-size: 24px">🕹️ Regras Principais</h3>

<h3>👩🏼‍💻 Jogadores:</h3>
<p>O Computador deve receber dois personagens para disputar a corrida em um objeto cada.</p>

<h3>🔎 Pistas:</h3>
<ul>
  <li style="margin-bottom: 2px"><label for="pistas-1-item">Os personagens irão correr em uma pista aleatória de 5 rodadas.</label></li>
  <li><label for="pistas-2-item">A cada rodada, será sorteado um bloco da pista que pode ser uma reta, curva ou confronto.</label>
    <ul>
      <li style="margin-bottom: 8px; margin-top: 10px"><input type="checkbox" id="pistas-2-1-item" /> <label for="pistas-2-1-item">Caso o bloco da pista seja uma RETA, o jogador deve jogar um dado de 6 lados e somar o atributo VELOCIDADE, quem vencer ganha um ponto.</label></li>
      <li style="margin-bottom: 8px"><input type="checkbox" id="pistas-2-2-item" /> <label for="pistas-2-2-item">Caso o bloco da pista seja uma CURVA, o jogador deve jogar um dado de 6 lados e somar o atributo MANOBRABILIDADE, quem vencer ganha um ponto.</label></li>
      <li style="margin-bottom: 8px"><input type="checkbox" id="pistas-2-3-item" /> <label for="pistas-2-3-item">Caso o bloco da pista seja um CONFRONTO, o jogador deve jogar um dado de 6 lados e somar o atributo PODER, quem perder, perde um ponto.</label></li>
      <li style="margin-bottom: 8px"><input type="checkbox" id="pistas-2-3-item" /> <label for="pistas-2-3-item">Nenhum jogador pode ter pontuação negativa (valores abaixo de 0).</label></li>
    </ul>
  </li>
</ul>

##

<h3 style="font-size: 24px">✅ Conclusão do jogo:</h3>
<label for="vitoria-item"> Vencerá aquele acumulou mais pontos.</label>
