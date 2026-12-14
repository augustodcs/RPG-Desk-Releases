# RPG Desk — Lançamentos Oficiais

Bem-vindo ao repositório oficial de distribuição do **RPG Desk**, uma plataforma completa para organizar e jogar aventuras de RPG de mesa em tempo real — tanto presencialmente na sua rede local (Wi-Fi / LAN / Modo TV) quanto remotamente com amigos através de túnel seguro (HTTPS).

> **Direitos Autorais:** Copyright © 2026 **Daniel Augusto de Campos da Silva**. Todos os direitos reservados.  
> Este repositório hospeda exclusivamente os **instaladores e pacotes compilados oficiais**. Consulte o arquivo [`LICENSE`](https://github.com/augustodcs/RPG-Desk-Releases/blob/main/LICENSE.txt) para os termos de uso.

---

## Como baixar e instalar (Windows)

Acesse a seção **[Releases](../../releases/latest)** ao lado direito e escolha uma das duas opções:

### Opção 1 — Instalador Windows (`.exe`) *(Recomendado)*
1. Baixe o arquivo `RPG-Desk-<versão>-x64-nsis.exe`.
2. Execute o instalador e escolha a pasta onde deseja instalar.
3. Ao concluir, abra pelo atalho **RPG Desk** no Menu Iniciar ou na Área de Trabalho (você também pode fixar na Barra de Tarefas).
4. **Não precisa instalar Node.js nem dependências na máquina**: todo o ambiente já vai isolado dentro da pasta do aplicativo.

### Opção 2 — Versão Portátil (`.zip`)
1. Baixe o arquivo `RPG-Desk-<versão>-x64-Portable.zip`.
2. Extraia o conteúdo em qualquer pasta (ou pendrive).
3. Execute **`RPG Desk.exe`**. Todos os dados da sua campanha (`data/`, backups e certificados) ficam armazenados de forma portátil na própria pasta extraída.

---

## Primeiros passos após abrir

1. Ao iniciar o **RPG Desk**, um ícone aparece na **Bandeja do Sistema (System Tray)** perto do relógio do Windows e abre o **Mini Console de Status**.
2. **Como o Mestre/Host joga:**
   - Clique em **`Abrir no App`** para usar em janela própria do aplicativo, **ou**
   - Clique em **`Abrir no Navegador`** (também acessível por qualquer navegador na mesma rede Wi-Fi via link/QR Code exibido no console ou `https://rpgdesk.local:PORT`).
3. **Como os jogadores entram:**
   - Na mesma rede Wi-Fi: escaneando o QR Code ou acessando o endereço de rede exibido no console do Mestre.
   - Em sessões pela internet: ative o modo **Túnel Remoto** no console (ex.: Cloudflare Tunnel ou Tailscale Funnel) e compartilhe sua URL pública HTTPS.
4. **Modo TV:** abra uma tela dedicada para projetor/TV escolhendo exatamente qual visão exibir (Mestre, jogador específico, NPC ou visão mesclada dos jogadores).
5. **Atualizações automáticas:** quando uma nova versão oficial sair aqui, o console e a bandeja do Windows notificam o Host e permitem atualizar com **backup automático** antes de aplicar a nova versão.

---

## Verificação de Integridade e Autenticidade

Toda release oficial publicada aqui acompanha:
- `SHA256SUMS.txt` — hashes SHA-256 de todos os binários publicados.
- `release-manifest.signed.json` — manifesto assinado criptograficamente em **Ed25519**, verificado automaticamente pelo atualizador interno da plataforma para impedir downloads adulterados ou não oficiais.

Para conferir manualmente no PowerShell após baixar o pacote:
```powershell
Get-FileHash .\RPG-Desk-*-x64-nsis.exe -Algorithm SHA256
```

---

## Requisitos
- **Sistema do Host (Servidor):** Windows 10 ou Windows 11 (64 bits).
- **Jogadores conectando na mesa:** qualquer navegador moderno no PC, notebook, tablet ou celular.
