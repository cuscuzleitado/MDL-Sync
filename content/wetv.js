// ============================================================
// PARSER: wetv.vip
// ============================================================

const SITE_PARSER = {
  siteName: "wetv",

  // Esses sites já lembram onde você parou por conta própria, então o
  // "retomar de onde parou" do MDL-Sync fica desligado aqui.
  supportsResume: false,

  // WeTV não expõe temporada na URL, então assumimos sempre 1.
  // O "slug" usa o ID da série (estável entre episódios), não o título,
  // já que o título só aparece formatado dentro da própria página.
  // Ex: https://wetv.vip/en/play/bau2n7vfm0tvhsc/y4102uv0vrn-EP01%3A_Love_Has_Fireworks
  //     -> { season: 1, episode: 1, slug: "bau2n7vfm0tvhsc" }
  getSeasonEpisode() {
    const path = window.location.pathname;
    const match = path.match(/^\/en\/play\/([^/]+)\/[^/]*-EP(\d+)/i);
    if (!match) return null;
    return { season: 1, episode: parseInt(match[2], 10), slug: match[1] };
  },

  // Extrai o nome do drama a partir do <title> da aba. O WeTV usa formatos
  // diferentes conforme a situação — reconhece todos:
  //   Carga completa: "EP1: Love Song in Winter - Watch HD Video Online - WeTV"
  //   Troca de episódio sem recarregar (autoplay / clique no player):
  //                   "EP3: Love Song in Winter | Love Song in Winter ..."
  //   Antigo:         "Love Has Fireworks EP1 Watch Free with Eng Sub | WeTV"
  //
  // Importante: depois de uma troca automática de episódio, o <title> às
  // vezes ainda mostra o episódio ANTERIOR por um instante. Se o número de
  // episódio do título não bate com o da URL, devolvemos null ("ainda não
  // atualizou") e o common.js continua tentando, em vez de aceitar dados
  // velhos ou desistir.
  getTitle() {
    const urlEpisode = this.getSeasonEpisode()?.episode ?? null;

    const candidates = [
      document.title,
      document.querySelector('meta[property="og:title"]')?.content
    ];

    for (const raw of candidates) {
      const parsed = raw ? this._parseTitle(raw) : null;
      if (!parsed) continue;
      // Título de outro episódio = ainda desatualizado, descarta.
      if (parsed.episode !== null && urlEpisode !== null && parsed.episode !== urlEpisode) continue;
      return parsed.name;
    }
    return null;
  },

  // Devolve { name, episode } ou null. "episode" pode ser null se o título
  // não trouxer número.
  _parseTitle(raw) {
    const clean = (name) =>
      name
        .split(/\s+\|\s+|\s+[-–—]\s+(?:Watch|WeTV)/i)[0]
        .trim();

    // Formato com "EPxx:" na frente (carga completa e troca sem recarregar).
    let match = raw.match(/^\s*EP\s*(\d+)\s*[:：]\s*(.+)$/i);
    if (match) {
      const name = clean(match[2]);
      if (name) return { name, episode: parseInt(match[1], 10) };
    }

    // Formato antigo: nome vem ANTES do "EPxx".
    match = raw.match(/^(.+?)\s+EP\s*(\d+)\b/i);
    if (match) return { name: match[1].trim(), episode: parseInt(match[2], 10) };

    return null;
  }
};

window.MDLSyncCommon.init(SITE_PARSER);
