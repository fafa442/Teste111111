# JR Burguer - Cardápio Digital

Cardápio digital responsivo para hamburgueria, com design moderno escuro (preto + laranja + amarelo), carrinho de compras e integração com WhatsApp.

## Funcionalidades

- **4 hamburgueres** com imagem, descrição e preço
- **Carrinho de compras** com controle de quantidade
- **Painel lateral** para gerenciar itens
- **Finalização via WhatsApp** com mensagem automática
- **Design responsivo** (mobile first)
- **Animações suaves** e efeitos visuais
- **Persistência** do carrinho no localStorage

## Como Rodar o Projeto

### Opcao 1: Abrir Direto no Navegador
1. Baixe ou clone este repositorio
2. Abra o arquivo `index.html` no navegador (Chrome, Firefox, Edge)

### Opcao 2: Servidor Local (recomendado para desenvolvimento)
```bash
# Usando Python 3
python -m http.server 8000

# Usando Node.js (npx)
npx serve .

# Usando PHP
php -S localhost:8000
```
Depois acesse: `http://localhost:8000`

## Como Publicar no GitHub Pages

1. **Crie um repositorio** no GitHub
2. **Envie os arquivos** para o repositorio:
   ```bash
   git init
   git add .
   git commit -m "Primeiro commit - JR Burguer"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/jrburguer.git
   git push -u origin main
   ```
3. **Ative o GitHub Pages:**
   - Va em **Settings** do repositorio
   - Clique em **Pages** (menu lateral)
   - Em "Source", selecione **Deploy from a branch**
   - Selecione a branch **main** e pasta **/(root)**
   - Clique em **Save**
4. **Acesse o site:**
   - URL sera: `https://SEU_USUARIO.github.io/jrburguer/`
   - Pode levar ate 2 minutos para propagar

## Estrutura do Projeto

```
jrburguer/
|-- index.html      # Estrutura principal
|-- style.css       # Estilos e design responsivo
|-- script.js       # Logica do carrinho e WhatsApp
|-- README.md       # Este arquivo
|-- images/
    |-- jr-burguer.jpg    # Foto do JR Burguer
    |-- jr-salada.jpg     # Foto do JR Salada
    |-- jr-bacon.jpg      # Foto do JR Bacon
    |-- jr-duplo.jpg      # Foto do JR Duplo
```

## Tecnologias

- **HTML5** semantico
- **CSS3** com variaveis, grid, flexbox e animacoes
- **JavaScript** puro (Vanilla JS)
- **Nenhuma dependencia externa**

## Personalizacao

| Elemento | Onde alterar |
|----------|-------------|
| Precos | `script.js` - array `products` |
| Numero WhatsApp | `script.js` - constante `phoneNumber` |
| Cores | `style.css` - variaveis `:root` |
| Produtos | `script.js` - array `products` |

## Contato

WhatsApp: +55 (42) 99951-3216
