// ============================================================
// PARSER: DramaHQ (dramahq.tv)
// ============================================================
// Só as páginas de série: /watch/tv/{id}/{temporada}/{episódio}
//   ex: https://dramahq.tv/watch/tv/279206/1/3
//
// O ID da URL é o ID da série no site (não tem nome nem slug no link), então:
//   - temporada e episódio vêm da URL;
//   - o nome do drama vem do <title> da aba:
//       "Watch Life is a Choice S1E3 Free HD Eng Sub & Download | DramaHQ"
//         -> "Life is a Choice"
//   - o mapeamento é por série + temporada (cada temporada é um título
//     separado no MDL), então a chave usa "{id}-s{temporada}".
//
// O site tem vários players na mesma página (alguns com <video>, outros não).
// O common.js já lida com isso: auto-sync, retomar, skip op e presence usam
// o <video> que estiver tocando.
// ============================================================

const SITE_PARSER = {
  siteName: "dramahq",

  getSeasonEpisode() {
    const match = window.location.pathname.match(/^\/watch\/tv\/(\d+)\/(\d+)\/(\d+)/);
    if (!match) return null;

    const id = match[1];
    const season = parseInt(match[2], 10);
    const episode = parseInt(match[3], 10);

    // Numa troca de episódio sem recarregar (site SPA) o <title> pode demorar
    // a atualizar. Só aceita quando o "S{n}E{n}" do título bate com a URL —
    // senão, continua tentando (e nunca mistura o nome de outra série).
    const fromTitle = document.title.match(/\bS(\d+)E(\d+)\b/i);
    if (!fromTitle || parseInt(fromTitle[1], 10) !== season || parseInt(fromTitle[2], 10) !== episode) return null;

    return { season, episode, slug: `${id}-s${season}` };
  },

  // "Watch Life is a Choice S1E3 Free HD Eng Sub & Download | DramaHQ" -> "Life is a Choice"
  getTitle() {
    const match = document.title.match(/^Watch\s+(.+?)\s+S\d+E\d+/i);
    if (!match) return null;
    return match[1].trim().replace(/\s*\(\d{4}\)\s*$/, "").trim();
  }
};

window.MDLSyncCommon.init(SITE_PARSER);
