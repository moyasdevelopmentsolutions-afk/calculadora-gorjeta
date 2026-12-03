# 🎄 Calculadora de Gorjetas
Descubra em segundos **quanto cada pessoa paga** na conta, com a gorjeta já incluída. Simples de usar, com visual natalino e feita só com HTML, CSS e JavaScript puro.

🔗 **Demo:** https://moyasdevelopmentsolutions-afk.github.io/calculadora-gorjeta/

## ✨ Funcionalidades

- **Resultado na hora:** clicou na porcentagem, o valor aparece, sem botão de "calcular".
- **Divisão por pessoas:** informe quantas pessoas vão dividir e veja o valor de cada uma.
- **Gorjeta em um toque:** botões prontos de 10%, 15% e 20%.
- **Valores em reais:** formatação no padrão brasileiro (R$ 1.234,56).
- **Atualização automática:** mudou a conta ou o número de pessoas, o resultado se ajusta sozinho.
- **Visual de Natal:** neve animada, gorro de Papai Noel e cores festivas.
- **Responsiva:** funciona bem no celular e no computador.
- **Acessível:** campos com rótulos, botões com estado (`aria-pressed`), resultado anunciado para leitores de tela e neve desligada para quem prefere menos movimento.

## 🧭 Como usar

1. Digite o **valor da conta**.
2. Informe **quantas pessoas** vão dividir (começa em 1).
3. Clique na **porcentagem** da gorjeta: 10%, 15% ou 20%.
4. Veja embaixo quanto **cada pessoa paga**, além do valor da gorjeta e do total.

## 🧮 Como o cálculo funciona

```
gorjeta      = conta × (porcentagem ÷ 100)
total        = conta + gorjeta
cada pessoa  = total ÷ número de pessoas
```

Exemplo: conta de R$ 100,00, gorjeta de 10% e 4 pessoas → gorjeta de R$ 10,00, total de R$ 110,00 e **R$ 27,50 por pessoa**.

## 🛠️ Tecnologias

- **HTML5**: estrutura semântica
- **CSS3**: layout com flexbox, gradientes e animações
- **JavaScript (ES6)**: lógica do cálculo e interação, sem bibliotecas

## 📁 Estrutura do projeto

```
calculadora-gorjeta/
├── index.html      # estrutura da página
├── style.css       # visual, neve e gorro
├── script.js       # lógica do cálculo
├── README.md
└── imagem/
    └── chapeu.png  # gorro de Papai Noel
```

## 🚀 Como rodar

**Direto no navegador:** baixe ou clone o projeto e abra o `index.html`. Não precisa instalar nada.

```bash
git clone https://github.com/moyasdevelopmentsolutions-afk/calculadora-gorjeta.git
cd calculadora-gorjeta
```

**Publicar grátis no GitHub Pages:** no repositório, vá em *Settings → Pages*, escolha a branch `main` e salve. O link da demo aparece ali.

## 🗺️ Ideias para o futuro

- [ ] Campo para digitar outra porcentagem de gorjeta
- [ ] Opção de arredondar o valor por pessoa
- [ ] Tema alternativo, sem o visual de Natal
- [ ] Lembrar a última conta usada

## 👨‍💻 Autor

**Vitor Augusto**
Desenvolvedor em formação, com foco em programação e automação.

- GitHub: [@moyasdevelopmentsolutions-afk](https://github.com/moyasdevelopmentsolutions-afk)
- LinkedIn: [Vitor Augusto de Oliveira Moya](https://www.linkedin.com/in/vitor-augusto-de-oliveira-moya-b35508432/)

Gostou do projeto? Deixe uma ⭐ no repositório!