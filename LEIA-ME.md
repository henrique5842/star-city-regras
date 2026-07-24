# Site de regras — Star City RP (React + Tailwind)

Versão nova, feita com **React + Vite + TailwindCSS**. Diferente da versão anterior (HTML puro),
esta precisa ser **compilada** uma vez para virar arquivos estáticos. Depois de compilada, a pasta
`dist/` é um site normal que você sobe em qualquer hospedagem — sem Node no servidor.

## O que tem de novo em relação ao site anterior

- 🌗 **Tema claro e escuro** com botão no topo (lembra a escolha do visitante).
- ⭐ **Favoritar regras** — o visitante marca as regras e pode filtrar só as favoritas (salvo no navegador dele).
- 🎯 **Filtro por gravidade** — mostrar só Advertência, Kick, Ban 1 dia, etc.
- 🔎 Busca instantânea sem acento, com destaque (igual antes, mas mais rápida).
- 🔗 **Link direto por regra** — clicar no número copia `seusite.com/#regra-2.4` para colar no Discord.
- 🔗 **Link de busca pronta** — `seusite.com/?q=assalto` abre já filtrado.
- ✅ **"Li e estou de acordo"** — registra no navegador do visitante que ele leu (com data).
- 📊 **Barra de progresso de leitura** no topo + índice lateral que acompanha a rolagem.
- 🖨️ Botão de imprimir / salvar PDF, layout responsivo, atalhos `/` e `Esc`.

---

## Como editar as regras

Só um arquivo interessa: **`src/data/regras.js`**. Nome da cidade, links, punições, regras e glossário
estão todos lá, com instruções no topo. É igual à versão anterior: você mexe só em texto entre aspas.

Novidade: uma regra pode ganhar a etiqueta **"novo"** — é só adicionar `novo: true` nela.

Depois de editar, você precisa **recompilar** (veja abaixo) e subir a pasta `dist/` de novo.

---

## Como compilar e publicar

Você faz isso **no seu PC** (é o mesmo PC onde estão os arquivos). Precisa do
[Node.js](https://nodejs.org) instalado (versão 18 ou mais nova).

1. Abra o terminal nesta pasta (`site-regras`).
2. Na primeira vez, instale as dependências (baixa uma vez só):

   ```bash
   npm install
   ```

3. Sempre que editar as regras, gere o site:

   ```bash
   npm run build
   ```

   Isso cria/atualiza a pasta **`dist/`**.

4. Suba **o conteúdo da pasta `dist/`** para a sua hospedagem (via FTP ou gerenciador de arquivos),
   na pasta que o domínio aponta. É só isso — a hospedagem não precisa de Node nem de nada especial.

### Ver antes de publicar

Para abrir o site no seu navegador enquanto edita, sem publicar:

```bash
npm run dev
```

Ele mostra um endereço tipo `http://localhost:5173` — abra no navegador. Conforme você salva o
`regras.js`, a página atualiza sozinha.

---

## Trocar a logo

Substitua **`public/logo.png`** pela sua, mantendo o nome. Recompile (`npm run build`).
Se o arquivo não existir, o site mostra só o nome da cidade — não quebra.

---

## Estrutura (só para referência)

```
src/data/regras.js   ⬅️ VOCÊ EDITA AQUI (conteúdo)
src/                 código React (não precisa mexer)
public/logo.png      sua logo
dist/                ⬅️ O QUE VOCÊ SOBE (gerado pelo build)
```

---

## Se algo der errado

- **`npm` não é reconhecido** → falta instalar o Node.js (nodejs.org). Feche e reabra o terminal depois.
- **A página abre em branco depois de editar** → quase sempre é vírgula ou aspas faltando no `regras.js`.
  Rode `npm run dev` e olhe o terminal / o console do navegador (F12): a linha do erro aparece.
- **Editei mas o site não mudou** → você esqueceu de rodar `npm run build`, ou é cache do navegador (Ctrl+F5).
- **Os acentos aparecem errados** → salve o `regras.js` em UTF-8 (no VS Code é o padrão).
