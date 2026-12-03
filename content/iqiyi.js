// ============================================================
// PARSER: iq.com (iQIYI)
// ============================================================

const SITE_PARSER = {
  siteName: "iqiyi",

  // Esses sites já lembram onde você parou por conta própria, então o
  // "retomar de onde parou" do MDL-Sync fica desligado aqui.
  supportsResume: false,

  // Acha o álbum (a página do drama) do episódio que está aberto.
  //
  // NÃO dá pra simplesmente pegar o primeiro link /album/ da página: o
  // iQIYI tem outros links de álbum antes do player (menu History, "Continue
  // watching", recomendações...), e o primeiro era de OUTRO drama (ex: um
  // que você viu na home). Por isso a escolha é validada de duas formas:
  //   1) Pela URL do episódio: "/play/life-is-a-choice-episode-1-xxxx" tem o
  //      nome do drama antes de "-episode-N-", e o slug do álbum correto é
  //      esse mesmo nome + ano + id ("life-is-a-choice-2024-xxxx").
  //   2) Se (1) não achar nada, pelo texto do link: precisa aparecer no
  //      <title> da aba (que é do drama aberto).
  // Se nada bater, devolve null ("ainda não carregou") em vez de chutar um
  // drama errado — o common.js continua tentando por alguns segundos.
  // Ex: link "OVERDO" -> href=".../album/overdo-2026-ekj37hbjxt?..."
  // Nome do drama a partir de um elemento. O título do iQIYI vem assim:
  //   <span class="intl-album-title-word-wrap"><span>When I Meet the Moon </span>
  //     <span class="tips-wrap"><span class="tips-word">more info</span><svg…>
  // então o textContent do conjunto traz "more info" junto. Pega só o 1º span
  // (o nome de verdade) e, por garantia, tira qualquer "more info" no fim.
  _cleanName(el) {
    if (!el) return "";
    const first = el.querySelector(":scope > span:first-child");
    const raw = (first || el).textContent || "";
    return raw.replace(/\s*more info\s*$/i, "").replace(/\s+/g, " ").trim();
  },

  // Nome do drama mostrado no título da página de episódio (acima do
  // "Episode N"). Null se o elemento ainda não existe.
  _getPageAlbumName() {
    const el = document.querySelector(".intl-album-title-word-wrap");
    const name = this._cleanName(el);
    return name || null;
  },

  _findAlbum() {
    const playMatch = window.location.pathname.match(/\/play\/(.+?)-episode-\d+-/i);
    const playName = playMatch ? playMatch[1].toLowerCase() : null;

    const links = [];
    for (const a of document.querySelectorAll('a[href*="/album/"]')) {
      const slugMatch = (a.getAttribute("href") || "").match(/\/album\/([^/?#]+)/);
      if (!slugMatch) continue;
      // Se o link envolve o título do iQIYI, tira o "more info" do nome.
      const wrap = a.matches(".intl-album-title-word-wrap") ? a : a.querySelector(".intl-album-title-word-wrap");
      const text = wrap ? this._cleanName(wrap) : (a.textContent || "").replace(/\s*more info\s*$/i, "").trim();
      links.push({ slug: slugMatch[1], text });
    }
    if (!links.length) return null;

    const norm = (str) => str.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

    // (1) slug do álbum = nome da URL + (ano opcional) + id, sem mais palavras.
    let chosenSlug = null;
    if (playName) {
      const prefix = playName + "-";
      const bySlug = links.find((l) => {
        const lower = l.slug.toLowerCase();
        return lower.startsWith(prefix) && /^(\d{4}-)?[a-z0-9]+$/.test(lower.slice(prefix.length));
      });
      if (bySlug) chosenSlug = bySlug.slug;
    }

    // (2) texto do link aparece no título da aba (o mais longo vence, pra
    // "Love" não ganhar de "Love Song in Winter").
    if (!chosenSlug) {
      // O nome do título da página (quando existe) vale como o título da aba.
      const pageTitle = ` ${norm(document.title || "")} ${norm(this._getPageAlbumName() || "")} `;
      let best = null;
      for (const l of links) {
        const name = norm(l.text);
        if (!name || !pageTitle.includes(` ${name} `)) continue;
        if (!best || name.length > best.len) best = { slug: l.slug, len: name.length };
      }
      if (best) chosenSlug = best.slug;
    }

    if (!chosenSlug) return null;

    // O nome vem de um link com o MESMO slug escolhido (que tenha texto).
    const named = links.find((l) => l.slug === chosenSlug && l.text);
    return { slug: chosenSlug, name: named ? named.text : this._getPageAlbumName() };
  },

  // Ex: https://www.iq.com/play/overdo-episode-1-1yqejndn9k0?lang=en_us
  //     -> { season: 1, episode: 1, slug: "overdo-2026-ekj37hbjxt" }
  getSeasonEpisode() {
    const episodeMatch = window.location.pathname.match(/-episode-(\d+)-/i);
    const album = this._findAlbum();
    if (!episodeMatch || !album) return null;

    return { season: 1, episode: parseInt(episodeMatch[1], 10), slug: album.slug };
  },

  getTitle() {
    const album = this._findAlbum();
    return album ? album.name : null;
  }
};

window.MDLSyncCommon.init(SITE_PARSER);
