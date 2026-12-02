# Publicar no GitHub Pages (de graça)

## Antes
- Conta no [GitHub](https://github.com).
- O repositório precisa ser **público** no plano gratuito: qualquer pessoa pode ver o site e os arquivos.

## Jeito 1: pedindo ao Claude Code
1. Extraia o `gcm-angra-site.zip` em uma pasta.
2. Instale o [Git](https://git-scm.com/downloads).
3. Abra a pasta no Claude Code e peça: **"publique este site no GitHub Pages seguindo o PUBLICAR.md"**.
4. O login no GitHub é feito por você, quando for pedido. Não envie senha ou token no chat.

## Jeito 2: pelo navegador, sem instalar nada
1. No GitHub, clique em **New repository**, dê um nome (por exemplo `estudos-gcm`), marque **Public** e crie.
2. Clique em **uploading an existing file** e arraste **o conteúdo** da pasta extraída (o `index.html` precisa ficar na raiz). Confirme em **Commit changes**.
3. Vá em **Settings → Pages**. Em **Source**, escolha **Deploy from a branch**, ramo **main**, pasta **/ (root)**, e salve.
4. Em alguns minutos o endereço aparece nessa tela: `https://SEU-USUARIO.github.io/estudos-gcm/`.

O arquivo `.nojekyll` é opcional neste projeto; se o upload pelo navegador o ignorar, não há problema.

## Depois
- Abra o endereço no celular e use "Adicionar à tela inicial".
- Para atualizar, envie os arquivos alterados para o mesmo repositório.
- Se um autor pedir a retirada de um texto de interpretação, apague o texto e as questões ligadas a ele no arquivo `js/dados/questoes-*.js` correspondente.
