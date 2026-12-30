# Charadas em família: projeto

"(D)" = decisão da família. "(P)" = proposta de quem construiu.

## Intenção
Jogo de adivinhar palavras com o celular na testa, para a família passar o tempo em filas e situações parecidas (D). Precisa abrir rápido, funcionar com sinal ruim e repetir pouco as palavras.

**Dá errado se:** contar pontos sozinho, demorar para começar, apagar a tela no meio da rodada ou parar de abrir com o tempo.

**Fora desta versão (P):** App Store, vídeo, times, categorias personalizadas, login, coleta de dados. Anúncios: nunca (D).

## Abordagens consideradas
| | Vantagem | Desvantagem |
|---|---|---|
| A. Nativo, conta gratuita | Vibração, melhor sensor | Para de abrir após 7 dias |
| B. Nativo, conta paga | Igual ao A, dura cerca de 1 ano | US$ 99/ano |
| **C. App web (escolhida, D)** | Grátis, não vence, abre em outros iPhones | Sem vibração, permissão do sensor, hospedagem |

Hospedagem: GitHub Pages, com código público.

## Telas
1. **Início:** grade com as 12 categorias, cada uma com cor suave e ícone simples. No topo, som ligado/desligado e tempo (60, 90 ou 120 s; padrão 60). As escolhas ficam salvas.
2. **Preparação:** o toque na categoria pede a permissão do sensor, se preciso, e libera o áudio. Mostra "Coloque o celular na testa". Quando ele fica deitado e na vertical por cerca de 1 s, conta 3, 2, 1.
3. **Jogo:** palavra enorme e tempo restante, sempre na horizontal. Um toque pausa, com as opções Continuar e Encerrar.
4. **Resultado:** total de acertos, lista em verde (acertou) e vermelho (passou), "Jogar de novo" e "Categorias". A palavra que estava na tela quando o tempo acabou aparece em cinza e não conta.

Visual (P): fundo claro, muito espaço, uma fonte do sistema, sem ícones ou logos das franquias. Durante o jogo, nada além da palavra e do tempo.

## Regras
- Para cima = acerto: tela verde, som de sucesso, +1 ponto (D).
- Para baixo = não sabe: tela vermelha, som de fracasso, 0 ponto (D; não descontar é P).
- A próxima palavra só aparece quando o celular volta à posição reta; até lá, nenhum novo gesto conta. O tempo continua correndo.
- Som ligado por padrão (P), curto e discreto, gerado no próprio app.
- Palavras em ordem aleatória. As usadas ficam salvas por categoria e só voltam quando ela acabar. Se acabar no meio da rodada, embaralha de novo sem repetir as da rodada.
- Se o app for para segundo plano, a rodada pausa.

## Palavras
12 categorias com 120 palavras únicas cada (D): Animais, Filmes e Séries, Comidas, Profissões, Famosos, Objetos, Lugares, Mímica, Harry Potter, O Senhor dos Anéis, Pokémon, Espiritismo.

Critérios (P):
- Português do Brasil, adequadas para todas as idades, na maioria fáceis ou médias.
- Harry Potter e O Senhor dos Anéis: nomes usados no Brasil; personagens, lugares, objetos, criaturas e, em Harry Potter, feitiços.
- Pokémon: criaturas mais conhecidas, com foco nas primeiras gerações.
- Espiritismo: doutrina de Allan Kardec no contexto brasileiro (conceitos, livros, personalidades, práticas), com respeito.
- Famosos: figuras muito conhecidas no Brasil e no mundo.

## Técnica
- HTML, CSS e JavaScript sem dependências; service worker para uso sem internet.
- Inclinação pela direção da gravidade. Dispara perto de 45° e rearma perto da vertical, com limites distintos. Ajustar os valores e o sentido no iPhone real.
- Funciona com a rotação do iPhone travada ou não: o app gira o conteúdo quando preciso, para qualquer lado em que o celular seja deitado.
- Tela acesa por Wake Lock, com alternativa para versões do iOS em que ele não funcione no app instalado.
- Sensor negado ou ausente: explicar como permitir e oferecer botões "Acertou" e "Passou".
- Testes automáticos: lógica dos gestos, pontuação, sorteio sem repetição e quantidade/unicidade das palavras.

## Ordem de construção
1. Versão mínima publicada, com poucas palavras: gesto, cores, sons, tela acesa.
2. **Teste no iPhone de verdade.** Conferir também o som com a chave de silencioso ligada.
3. Ajustes, 1.440 palavras, visual final e uso sem internet.
4. Teste final em modo avião, pelo ícone da Tela de Início.

## Por conta de quem constrói
Tons exatos, ícones, timbre dos sons, textos curtos da interface e organização dos arquivos.
