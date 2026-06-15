# Lista de Casamento - Vanessa & Douglas

Um site elegante e responsivo para compartilhar lista de presentes de casamento com convidados.

## 🎁 Características

- ✨ Design elegante e sofisticado
- 🎨 Paleta de cores verde sage e ouro
- 📱 Totalmente responsivo (funciona em mobile, tablet e desktop)
- 💾 Presentes reservados são salvos no navegador (localStorage)
- 💳 Seção PIX com cópia automática
- 🖼️ Imagens do Unsplash (alta qualidade)

## 📋 Como usar

### 1. Clonar o repositório
```bash
git clone https://github.com/dougpereira92-sketch/presentes.git
cd presentes
```

### 2. Abrir no navegador
Basta abrir o arquivo `index.html` no seu navegador ou usar um servidor local:

```bash
# Com Python 3
python -m http.server 8000

# Com Node.js (npm)
npx http-server
```

Acesse: `http://localhost:8000`

### 3. Usar com GitHub Pages
O site já está configurado para funcionar com GitHub Pages:

1. Vá para as configurações do repositório (Settings)
2. Procure por "GitHub Pages"
3. Selecione "main" como branch de origem
4. Seu site estará em: `https://dougpereira92-sketch.github.io/presentes`

## 🎨 Customização

### Editar chave PIX
Abra `index.html` e procure por:
```html
<span id="pix-chave">seu-email-ou-celular@aqui.com</span>
```

Substitua pelo seu PIX real.

### Adicionar/Remover presentes
Abra `script.js` e edite o array `itensPresente`:

```javascript
{
    nome: "Nome do Presente",
    imagem: "URL da imagem ou caminho local"
}
```

### Alterar cores
Abra `styles.css` e modifique as variáveis CSS:

```css
:root {
    --sage-green: #8A9A86;      /* Verde sage */
    --dark-sage: #4A5548;       /* Verde escuro */
    --accent-gold: #D4AF37;     /* Ouro */
}
```

### Alterar nomes dos noivos
Edite em `index.html`:
```html
<h1>Vanessa & Douglas</h1>
```

## 📂 Estrutura do projeto

```
presentes/
├── index.html      # Página principal
├── styles.css      # Estilos
├── script.js       # Funcionalidades
└── README.md       # Este arquivo
```

## ⚙️ Funcionalidades

### Reservar Presente
- Clique em "Presentear 🎁" no cartão do presente
- Confirme sua escolha
- O presente ficará marcado como escolhido
- A reserva é salva no navegador

### Copiar chave PIX
- Clique em "Copiar Chave PIX"
- A chave será copiada para a área de transferência
- Aparecerá uma mensagem de confirmação

## 🌐 Imagens

O site usa imagens do [Unsplash](https://unsplash.com), um banco de imagens gratuito de alta qualidade. As imagens aparecem automaticamente com fallback para placeholder se houver erro.

## 📝 Licença

Livre para usar e customizar para seu casamento! 💕

## 💬 Contato

Qualquer dúvida, entre em contato ou abra uma issue neste repositório.

---

**Com amor, Vanessa & Douglas ❤️ 2026**