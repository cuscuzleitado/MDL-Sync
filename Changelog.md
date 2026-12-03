### Changelog - English

**v0.1.6**
- New sites: **DramaHQ** (series pages; each season is treated as a separate title, and multiple players on the same page are supported) and **PeliculaPlay** (part of Seekee).
- **KissKH, WeTV, iQIYI and DramaHQ:** the “Mark on MDL” button now appears when you open an episode from inside the site, without needing to reload the page (F5).
- Added **Discord presence**, shown as “Watching <drama>”, with the drama name, “Episode x/xx”, cover, progress bar, “Paused” state and “View on MyDramaList” button. All text is in English.
- Discord presence works on every supported site and VLC. In **Settings → Discord presence**, you can enable or disable it per site. The “detail/drama” sites (123flmsfree, 123pelicula, flixlat, cuevana19, dramasfree, solo-latino, PeliculaPlay, etc.) are grouped as **Seekee**. New sites appear in the lists automatically.
- Connect to Discord by logging in with your Discord account directly through the extension. No additional app or installation is required. You can also choose the status shown while watching (Online / Idle / Do not disturb).
- A **“Showing on Discord ✓”** message appears once when you open a page, as soon as your activity is actually being displayed on Discord.
- Added Settings page 2 (**“More ›”** next to Back): **Excluded sites** (disable MDL-Sync on selected sites), **Quick skip** (choose how many seconds to skip and a shortcut key) and **Changelog**.
- **Mapped Titles** now show the drama name with the site underneath (e.g. “Small Talk · ClubDoDorama”), making it easy to distinguish the same drama mapped on two sites.
- Added a **“skip op”** button to Mapped Titles. Set when the opening starts and where to jump (e.g. 0:32 → 1:40); every episode of that title skips it automatically, once each time you open the episode.
- Auto-sync no longer sends a system notification. It now displays **“Episode x Synced ✓”** over the video, including in fullscreen.
- Auto-sync, resume, skip op and Discord presence now follow whichever video is playing, allowing sites with multiple players on the same page to work.
- The last-episode rating now uses stars, like MyDramaList. Hover over the stars and click; the number beside them is the exact score that will be sent.
- New users get a short **“Getting started”** guide in the popup. It disappears permanently when you click **“Understand”**.
- **VLC:** the popup now shows the episode playing in VLC, and VLC also supports Discord presence.
- On “detail/drama” sites, square-bracket tags at the beginning or end of the page title (such as “[Português Legendas]”) are removed, so only the drama name is used.
- **WeTV:** fixed the badge staying on the previous episode (and auto-sync not counting) when WeTV switches episodes by itself. WeTV changes the tab title format on these automatic switches (e.g. “EP3: Drama | Drama”), which the extension didn’t recognize; it now does, and also waits if the title still shows the old episode.
- The Changelog page opens once after each update. You can reopen it anytime from **Settings → More → Changelog**.

**v0.1.5**
- Added **Resume playback**: saves your position (15 seconds before where you stopped) while you watch, and offers to continue when you reopen the episode, right above the "Mark on MDL" button. The saved position isn't overwritten until you watch 1 minute past it, so opening an episode from 0:00 doesn't erase it. Can be turned off in Settings. Not used on WeTV and iQIYI.
- Added optional **Viki extras** in Settings: automatic "Skip Ad" and "Skip Intro" clicks (both off by default). "Skip ad" requests an extra browser permission only when you turn it on.
- Added support for **dramasfree.com** and **solo-latino.com** (same template as the other "detail/drama" sites).
- kisskh is now supported on its **kisskh.co, kisskh.mx and kisskh.xyz** mirrors, sharing the same saved mappings.
- Removed the "AUTO ACTIVATED" label from the badge.

**v0.1.4**
- Renamed the extension to **MDL-Sync**.
- Added a `LICENSE` file (MIT).
- Added support for **tokusatsus.com (TokuDrive)**. This site uses random per-episode IDs in the URL (no stable identifier), so detection is based entirely on page content: the episode number from `<h1 class="video-title">` (handles both "Episódio 1" and bare "01" formats) and the drama name from the `.playlist-header` heading.
- Added support for tracking local files played in **VLC**, via VLC's built-in Web Interface (`localhost:8080`). Since VLC has no `<video>` element or per-episode URL, this uses a dedicated polling approach: reads the filename from the `#mediaTitle` element, and progress from VLC's `/requests/status.json` API (with a DOM-based fallback using `#currentTime`/`#totalTime` if that request fails).

**v0.1.3**

Fixes:
- Fixed Viki auto-sync firing almost instantly, before the episode even starts. Viki plays a ~4 second "Rakuten Viki" branding clip before the actual episode, and that clip is also a `<video>` element — 80% of 4 seconds is reached in about 3 seconds, so auto-sync was triggering on the branding clip instead of the real episode. Any video shorter than 3 minutes is now ignored, since no real episode is that short.
- Fixed Viki failing to detect episodes opened via "Continue Watching." Those links use a short URL (e.g. `viki.com/videos/12345v`) that doesn't contain the show's slug or episode number, unlike the full URL format. The extension now reads this info from the page's `og:url` meta tag instead, which always contains the full slug/episode info regardless of which URL format is being viewed. As a side benefit, this also makes the stored title mapping independent of the on-screen display language.
- Fixed a "stale page title/episode" race condition on single-page-app sites (Viki, kisskh, etc.). When navigating to a new episode without a full page reload (including autoplay-triggered transitions), the extension could sometimes detect the previous episode for a brief moment before the new one loaded, requiring a manual refresh to fix. It now compares the actually-detected episode (not just the page title) before accepting a new detection after a URL change.
- Fixed WeTV title parsing after WeTV changed their page title format (the episode number now appears before the drama name). Both the old and new formats are now supported, and parsing no longer depends on "Watch Free / Watch HD / Watch VIP" text, which varies depending on the viewer's account/plan.
- Fixed episodes not updating the watch status on MDL. Syncing a non-final episode now explicitly sets the status to "Currently Watching," so a title previously in "Plan to Watch" (or On-Hold, etc.) moves correctly instead of staying put.
- Auto-sync now re-attaches correctly if a site swaps out the entire `<video>` element when transitioning from an intro clip to the real episode player.

**v0.1.2**
- Added optional rating system for the final episode of a drama (score 1.0–10.0, MDL's own scale).
- Final episode now automatically marks the title as "Completed" on MDL when synced, independent of whether a rating was given.
- Rating picker now appears immediately after syncing the final episode, no page reload needed.
- Entire UI translated to English (buttons, badge, notifications, popup).
- New extension icon.
- Backward-compatible with mappings saved by earlier versions.

**v0.1.1**
- Added auto-sync: once a title has been manually matched to MDL at least once, the extension automatically syncs progress after you've watched 80% of an episode (no click needed).
- Persistent "Already synced ✓" indicator on the floating button — stays marked across page reloads and after exiting fullscreen, so it's clear at a glance whether an episode was already tracked.
- Native browser notifications on auto-sync completion (visible even in fullscreen, where the on-page badge is hidden).
- Retry logic for messages to the background script, to recover from the browser's service worker going idle (common after the computer sleeps/hibernates).
- Detection retry loop for single-page-app sites (Angular/React/Vue) that render the page title asynchronously.
- URL-change watcher so sites that swap episodes without a full page reload are still detected correctly.

**v0.1.0**
- Initial release.
- Automatic detection of drama title, season, and episode on supported streaming sites.
- One-click sync button to mark episodes as watched on MyDramaList.
- Manual title-matching flow for cases where the drama's name differs between the streaming site and MDL.
- Supported sites: Viki, WeTV, iQIYI, and others.

### Changelog - Português

**v0.1.6**
- **Sites novos:** DramaHQ (páginas de séries; cada temporada é tratada como um título separado, com suporte a vários players na mesma página) e PeliculaPlay (parte do Seekee).
- **KissKH, WeTV, iQIYI e DramaHQ:** o botão “Mark on MDL” agora aparece quando você abre um episódio de dentro do próprio site, sem precisar recarregar a página (F5).
- Adicionada a **presence no Discord**, exibida como “Watching <drama>”, com o nome do drama, “Episode x/xx”, capa, barra de progresso, estado “Paused” e botão “View on MyDramaList”. Todo o texto fica em inglês.
- A presence no Discord funciona em todos os sites suportados e no VLC. Em **Settings → Discord presence**, dá pra ativar ou desativar por site. Os sites “detail/drama” (123flmsfree, 123pelicula, flixlat, cuevana19, dramasfree, solo-latino, PeliculaPlay etc.) são agrupados como **Seekee**. Sites novos aparecem nas listas automaticamente.
- Conecte-se ao Discord fazendo login com sua conta diretamente pela extensão. Não é necessário instalar nenhum aplicativo adicional. Também dá pra escolher o status mostrado enquanto você assiste (Online / Ausente / Não perturbe).
- A mensagem **“Showing on Discord ✓”** aparece uma vez ao abrir uma página, assim que sua atividade realmente estiver sendo exibida no Discord.
- Adicionada a página 2 das Settings (**“More ›”** ao lado de Back): **Excluded sites** (desativa o MDL-Sync nos sites escolhidos), **Quick skip** (escolha quantos segundos pular e uma tecla de atalho) e **Changelog**.
- **Mapped Titles** agora mostram o nome do drama com o site logo abaixo (ex.: “Small Talk · ClubDoDorama”), facilitando diferenciar o mesmo drama mapeado em dois sites.
- Adicionado o botão **“skip op”** em Mapped Titles. Defina quando a abertura começa e para onde pular (ex.: 0:32 → 1:40); todos os episódios daquele título pulam a abertura automaticamente, uma vez cada vez que você abre o episódio.
- O auto-sync não envia mais uma notificação do sistema. Agora mostra **“Episode x Synced ✓”** sobre o vídeo, inclusive em tela cheia.
- O auto-sync, o retomar, o skip op e a presence no Discord agora acompanham o vídeo que estiver tocando, permitindo o funcionamento de sites com vários players na mesma página.
- A nota do último episódio agora usa estrelas, como no MyDramaList. Passe o mouse pelas estrelas e clique; o número ao lado é a nota exata que será enviada.
- Novos usuários recebem um guia rápido **“Getting started”** no popup. Ele desaparece permanentemente quando você clica em **“Understand”**.
- **VLC:** o popup agora mostra o episódio que está tocando no VLC, e o VLC também tem suporte à presence no Discord.
- Nos sites “detail/drama”, tags entre colchetes no começo ou no fim do título da página (como “[Português Legendas]”) são removidas, então só o nome do drama é usado.
- **WeTV:** corrigido o badge que ficava no episódio anterior (e o auto-sync que não contava) quando o WeTV troca de episódio sozinho. Nessas trocas automáticas o WeTV muda o formato do título da aba (ex.: “EP3: Drama | Drama”), que a extensão não reconhecia; agora reconhece, e também espera se o título ainda mostrar o episódio antigo.
- A página do Changelog abre uma vez depois de cada atualização. Você pode abri-la novamente quando quiser em **Settings → More → Changelog**.

**v0.1.5**
- Adicionado o **Retomar de onde parou**: guarda sua posição (15 segundos antes de onde você parou) enquanto você assiste, e oferece continuar quando você reabre o episódio, logo acima do botão "Mark on MDL". A posição salva não é sobrescrita até você assistir 1 minuto além dela, então abrir um episódio do 0:00 não a apaga. Dá pra desligar nas Settings. Não é usado no WeTV nem no iQIYI.
- Adicionados **extras do Viki** opcionais nas Settings: cliques automáticos em "Skip Ad" e "Skip Intro" (os dois desligados por padrão). O "Skip ad" só pede a permissão extra do navegador quando você liga.
- Adicionado suporte pro **dramasfree.com** e pro **solo-latino.com** (mesmo template dos outros sites "detail/drama").
- O kisskh agora é suportado nos espelhos **kisskh.co, kisskh.mx e kisskh.xyz**, compartilhando os mesmos mapeamentos salvos.
- Removido o texto "AUTO ACTIVATED" do badge.

**v0.1.4**
- Extensão renomeada pra **MDL-Sync**.
- Adicionado arquivo `LICENSE` (MIT).
- Adicionado suporte pro **tokusatsus.com (TokuDrive)**. Esse site usa IDs aleatórios por episódio na URL (sem identificador estável), então a detecção é baseada inteiramente no conteúdo da página: o número do episódio vem do `<h1 class="video-title">` (cobre tanto "Episódio 1" quanto só "01") e o nome do drama vem do cabeçalho `.playlist-header`.
- Adicionado suporte pra rastrear arquivos locais tocados no **VLC**, via interface Web nativa do VLC (`localhost:8080`). Como o VLC não tem tag `<video>` nem URL por episódio, isso usa uma abordagem própria de polling: lê o nome do arquivo do elemento `#mediaTitle`, e o progresso da API `/requests/status.json` do VLC (com um plano B via DOM usando `#currentTime`/`#totalTime` caso essa requisição falhe).

**v0.1.3**

Correções:
- Corrigido o auto-sync do Viki disparando quase instantaneamente, antes do episódio nem começar. O Viki toca um clipe de ~4 segundos da marca "Rakuten Viki" antes do episódio de verdade, e esse clipe também é um elemento `<video>` — 80% de 4 segundos é atingido em uns 3 segundos, então o auto-sync disparava em cima da vinheta em vez do episódio real. Qualquer vídeo com menos de 3 minutos agora é ignorado, já que nenhum episódio de verdade é tão curto.
- Corrigido o Viki não detectando episódios abertos pelo "Continue Watching". Esses links usam uma URL curta (ex: `viki.com/videos/12345v`) que não contém o slug nem o número do episódio, diferente da URL completa. A extensão agora lê essa informação da meta tag `og:url` da página, que sempre traz o slug/episódio completo independente de qual formato de URL está sendo usado. De bônus, isso também torna o mapeamento salvo independente do idioma exibido na tela.
- Corrigida uma condição de corrida de "título/episódio desatualizado" em sites de página única (Viki, kisskh, etc.). Ao navegar pra um episódio novo sem recarregar a página inteira (incluindo trocas automáticas por autoplay), a extensão às vezes detectava o episódio anterior por um instante antes do novo carregar, exigindo um refresh manual pra corrigir. Agora ela compara o episódio realmente detectado (não só o título da página) antes de aceitar uma nova detecção depois de uma troca de URL.
- Corrigido o parsing de título do WeTV depois que o WeTV mudou o formato do título da página (o número do episódio agora aparece antes do nome do drama). Os dois formatos, antigo e novo, agora são suportados, e o parsing não depende mais do texto "Watch Free / Watch HD / Watch VIP", que varia conforme a conta/plano de quem está assistindo.
- Corrigidos episódios sincronizando sem atualizar o status de andamento no MDL. Sincronizar um episódio que não é o último agora força o status pra "Currently Watching", então um título que estava em "Plan to Watch" (ou On-Hold, etc.) é movido corretamente em vez de ficar preso lá.
- O auto-sync agora reconecta corretamente se um site trocar a tag `<video>` inteira na transição da vinheta pro player do episódio real.

**v0.1.2**
- Adicionado sistema de nota opcional pro último episódio de um drama (nota de 1.0 a 10.0, escala do próprio MDL).
- O último episódio agora marca o título como "Completed" no MDL automaticamente ao sincronizar, independente de ter recebido uma nota ou não.
- O seletor de nota agora aparece imediatamente depois de sincronizar o último episódio, sem precisar recarregar a página.
- Interface toda traduzida pra inglês (botões, badge, notificações, popup).
- Ícone novo da extensão.
- Compatível com mapeamentos salvos por versões anteriores.

**v0.1.1**
- Adicionado auto-sync: assim que um título já foi casado manualmente com o MDL pelo menos uma vez, a extensão sincroniza o progresso automaticamente depois que você assistir 80% de um episódio (sem precisar clicar).
- Indicador permanente de "Already synced ✓" no botão flutuante — continua marcado entre recarregamentos de página e depois de sair da tela cheia, então sempre fica claro de relance se um episódio já foi rastreado.
- Notificações nativas do navegador quando o auto-sync termina (visíveis mesmo em tela cheia, onde o badge da página fica escondido).
- Lógica de repetição pras mensagens pro background script, pra se recuperar de quando o service worker do navegador fica inativo (comum depois do computador hibernar/dormir).
- Loop de repetição na detecção pra sites de página única (Angular/React/Vue) que renderizam o título da página de forma assíncrona.
- Monitor de mudança de URL, pra sites que trocam de episódio sem recarregar a página inteira continuarem sendo detectados corretamente.

**v0.1.0**
- Lançamento inicial.
- Detecção automática de título do drama, temporada e episódio em sites de streaming suportados.
- Botão de sync com um clique pra marcar episódios como assistidos no MyDramaList.
- Fluxo de matching manual de título pros casos em que o nome do drama diverge entre o site de streaming e o MDL.
- Sites suportados: Viki, WeTV, iQIYI, e outros.
