import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import TopBar from "./quartz/components/sfiemt/TopBar"
import SpaceHeader from "./quartz/components/sfiemt/SpaceHeader"
import PageProperties from "./quartz/components/sfiemt/PageProperties"
import SiteFooter from "./quartz/components/sfiemt/SiteFooter"
import SmartTitle from "./quartz/components/sfiemt/SmartTitle"

/**
 * Layout no estilo Confluence:
 *  - barra superior fixa com a marca, a pesquisa e o tema
 *  - barra lateral do espaço com a árvore de páginas
 *  - trilha de navegação, título, autoria/data e propriedades da página
 *  - "Nesta página" e "Referenciada por" à direita
 */

const topBar = TopBar({
  brand: "Sistema FIEMT",
  product: "Wiki de Processos",
  components: [Component.Search(), Component.Darkmode()],
})

const space = SpaceHeader({
  name: "Arquitetura de Processos",
  subtitle: "Sistema FIEMT",
  initials: "AP",
})

const pageTree = Component.Explorer({
  title: "Páginas",
  folderDefaultState: "collapsed",
  folderClickBehavior: "link",
  useSavedState: true,
  // esconde a pasta de etiquetas e os arquivos readme vazios
  filterFn: (node) =>
    node.slugSegment !== "tags" && node.slugSegment.toLowerCase() !== "readme",
})

const breadcrumbs = Component.Breadcrumbs({
  rootName: "Arquitetura de Processos",
  spacerSymbol: "/",
  showCurrentPage: false,
})

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [topBar],
  afterBody: [],
  footer: SiteFooter({
    text: "Sistema FIEMT · Arquitetura de Processos",
    links: {
      "Página inicial": "/sfiemt-arquitetura-de-processos/",
      "Repositório no GitHub": "https://github.com/haynersan/sfiemt-arquitetura-de-processos",
    },
  }),
}

export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: breadcrumbs,
      condition: (page) => page.fileData.slug !== "index",
    }),
    SmartTitle(),
    Component.ContentMeta({ showComma: false }),
    PageProperties(),
  ],
  left: [space, pageTree],
  right: [
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
    Component.TagList(),
  ],
}

export const defaultListPageLayout: PageLayout = {
  beforeBody: [breadcrumbs, SmartTitle(), Component.ContentMeta({ showComma: false })],
  left: [space, pageTree],
  right: [],
}
