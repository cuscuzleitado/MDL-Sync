// ============================================================
// PARSER: DramaHQ (dramahq.tv)
// ============================================================
// Só as páginas de episódio de série:
//   /watch/drama/{slug}/season-{temporada}/episode-{episódio}
//   ex: https://dramahq.tv/watch/drama/live-in-this-moment/season-1/episode-1
//
//   - slug, temporada e episódio vêm da URL;
//   - o nome do drama vem do <title> da aba:
//       "Live in This Moment Episode 1 Eng Sub – Watch & Download"
//         -> "Live in This Moment"
//     A partir da 2ª temporada o título traz "Season N":
//       "A Returner's Magic Should Be Special Season 2 Episode 10 Eng Sub"
//   - o mapeamento é por série + temporada (cada temporada é um título
//     separado no MDL), então a chave usa "{slug}-s{temporada}".
//
// O site pode ter vários players na mesma página (alguns com <video>, outros
// não). O common.js já lida com isso: auto-sync, retomar, skip op e presence
// usam o <video> que estiver tocando.
// ============================================================

const DRAMAHQ_TITLE_REGEX = /^(.+?)(?:\s+Season\s+(\d+))?\s+Episode\s+(\d+)\b/i;

const SITE_PARSER = {
  siteName: "dramahq",

  getSeasonEpisode() {
    const match = window.location.pathname.match(/^\/watch\/drama\/([^/]+)\/season-(\d+)\/episode-(\d+)/);
    if (!match) return null;

    const slug = match[1];
    const season = parseInt(match[2], 10);
    const episode = parseInt(match[3], 10);

    // Numa troca de episódio sem recarregar (site SPA) o <title> pode demorar
    // a atualizar. Só aceita quando temporada e episódio do título batem com a
    // URL — senão, continua tentando.
    const fromTitle = document.title.match(DRAMAHQ_TITLE_REGEX);
    if (!fromTitle || parseInt(fromTitle[2] || "1", 10) !== season || parseInt(fromTitle[3], 10) !== episode) return null;

    return { season, episode, slug: `${slug}-s${season}` };
  },

  // "Live in This Moment Episode 1 Eng Sub – Watch & Download" -> "Live in This Moment"
  getTitle() {
    const match = document.title.match(DRAMAHQ_TITLE_REGEX);
    if (!match) return null;
    return match[1].trim().replace(/\s*\(\d{4}\)\s*$/, "").trim();
  }
};

window.MDLSyncCommon.init(SITE_PARSER);
