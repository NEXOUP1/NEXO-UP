# NEXO UP — Landing page

Landing page estática (HTML + CSS + JavaScript puro) da agência **NEXO UP**, com a campanha **"Virada de Ano, Clientes Chegando"**. Sem build, sem dependências pagas.

## Estrutura

```
nexo-up-landing/
├── index.html            # página (HTML semântico, SEO, dados estruturados)
├── css/style.css         # estilos (mobile-first, organizado por seções)
├── js/config.js          # ⚙️ configuração: WhatsApp, Instagram, data final da campanha
├── js/main.js            # comportamento (menu, animações, links de contato, fim da campanha)
├── assets/img/
│   ├── logo.png          # logo ORIGINAL (arquivo enviado, sem alterações)
│   ├── logo-512.png      # a mesma logo, apenas redimensionada/otimizada
│   ├── logo-192.png      # idem
│   ├── logo-96.png       # idem
│   ├── favicon-32.png    # idem
│   └── apple-touch-icon.png
├── robots.txt
├── sitemap.xml
└── .nojekyll
```

Todos os caminhos são **relativos**, então a página funciona tanto na raiz de um domínio quanto em `usuario.github.io/repositorio/`.

## Rodar localmente

Basta abrir o `index.html` no navegador. Se preferir um servidor local:

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório (ou use o existente) e envie **todo o conteúdo desta pasta** para a raiz.
2. No GitHub: **Settings → Pages → Build and deployment**.
3. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
4. Aguarde 1–2 minutos. O endereço será `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Antes de publicar — pendências para confirmação

| # | Pendência | Onde ajustar |
|---|-----------|--------------|
| 1 | **Desconto de 50%: vale só no primeiro mês ou durante toda a contratação?** A página NÃO afirma nenhuma das duas coisas; diz que os detalhes são confirmados no atendimento. Após decidir, atualize o FAQ e a observação abaixo dos planos. | `index.html` (seções `#planos` e `#faq`, comentários `PENDENTE`) |
| 2 | **Número do WhatsApp.** Enquanto estiver vazio, os botões levam ao direct do Instagram e o ícone de WhatsApp do rodapé fica escondido. | `js/config.js` → `whatsappNumber` |
| 3 | **Forma de pagamento.** A resposta do FAQ é genérica (combinada no atendimento). Troque pela regra real, se quiser. | `index.html` (FAQ) |
| 4 | **Endereço público.** O `canonical`, o `og:url` e o `sitemap.xml` usam `https://nexoup1.github.io/nexo-up/`. Se o endereço final for outro, troque nesses três lugares. | `index.html`, `sitemap.xml`, `robots.txt` |
| 5 | **Entregas dos planos.** Foram usadas só as informações já definidas no projeto (START: 4 vídeos; GROWTH: 8 vídeos + artes; PREMIUM: 12 vídeos, 8 artes e planejamento estratégico). Ajuste se algo mudou. | `index.html` (`.plan-list`) |

## Campanha

- Nome: **Virada de Ano, Clientes Chegando**
- Oferta: **50% de desconto** em qualquer plano (START, GROWTH e PREMIUM)
- Condições: **25 primeiros contratos**, prazo máximo **31/12/2026**
- Valores: START R$ 300 → R$ 150 · GROWTH R$ 500 → R$ 250 · PREMIUM R$ 800 → R$ 400

Depois de **31/12/2026 às 23h59 (Brasília)** o JavaScript esconde sozinho o banner, os selos de 50% e os preços promocionais, e a página passa a mostrar os preços normais. A data fica em `js/config.js` (`promoEndsAt`).

> O 25º contrato **não** é controlado pela página (ela não sabe quantos contratos foram fechados). Quando as vagas acabarem, apague as seções marcadas com a classe `promo-only` ou ajuste `promoEndsAt` para uma data já passada.

## Logo

A logo é o arquivo original enviado (`assets/img/logo.png`, com a verificação SHA-256 idêntica ao original). As demais versões são apenas cópias redimensionadas da mesma imagem para carregar mais rápido. Nada foi redesenhado.

## Observações

- Fonte: Poppins, via Google Fonts (gratuita). Sem ela, a página usa a fonte do sistema.
- Sem cookies, sem rastreadores e sem dados de clientes no código.
- Animações respeitam a preferência "reduzir movimento" do sistema.
