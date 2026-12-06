# Fila Zero

> Saúde pública sem espera. Sua vez, no seu tempo.

O **Fila Zero** é um projeto acadêmico de site estático que imagina como seria pegar senha numa UBS (Unidade Básica de Saúde) pelo celular: o paciente entra na fila de casa, acompanha a posição em tempo real e só sai quando estiver perto da sua vez. A recepção da unidade chama as senhas por um painel simples.

## Páginas

| Página | Arquivo | O que tem |
|---|---|---|
| Início | `pagina1/index.html` | Apresentação do serviço, como funciona, fila das unidades, serviços, depoimentos e dúvidas |
| Pegar senha | `pagina2/senha.html` | Formulário em 3 passos (unidade, atendimento, CPF), modo agendar e a senha gerada na tela |
| Painel da UBS | `pagina3/painel.html` | Painel da recepção: chamar a próxima senha, gerar senha de balcão e filtrar a fila por serviço |

As três páginas são ligadas pelo menu, pelos botões e pelo rodapé.

## Funcionalidades

- **Página inicial:** menu responsivo, abas de serviços, perguntas frequentes que abrem e fecham, e números animados.
- **Pegar senha:** máscara e validação de CPF, escolha entre senha agora ou agendamento, prioridade para idosos, gestantes e PCD, e a senha que aparece com animação de impressão.
- **Painel da UBS:**
  - chama a próxima senha, sempre com prioridade primeiro, e mostra a sala;
  - gera senha de balcão para quem não tem celular (`B-` normal, `P-` prioritária);
  - filtra a fila por clínico, vacinação, odontologia e exames;
  - atualiza os contadores de atendidos, fila e espera estimada.

Todos os dados são simulados em JavaScript. Não há back-end.

## Tecnologias

- HTML5
- CSS3 (variáveis, grid, flexbox, animações e responsivo)
- JavaScript puro
- Fonte [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans)

## Paleta de cores

| Cor | Hex |
|---|---|
| Verde | `#15c087` |
| Coral | `#fa533d` |
| Amarelo | `#f5b941` |
| Texto | `#12302f` |
| Fundo | `#f5faf9` |

## Estrutura

```
fila-zero/
├── pagina1/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── pagina2/
│   ├── senha.html
│   ├── senha.css
│   └── senha.js
└── pagina3/
    ├── painel.html
    ├── painel.css
    └── painel.js
```

O `style.css` da página 1 guarda as cores e os componentes base. A página 2 e a página 3 reaproveitam esse arquivo e só adicionam o que é delas.

## Como rodar

Não precisa instalar nada.

1. Clone o repositório:
   ```bash
   git clone https://github.com/devguisousa/fila-zero.git
   ```
2. Abra o arquivo `pagina1/index.html` no navegador.

---

© 2026 Fila Zero · Projeto acadêmico
