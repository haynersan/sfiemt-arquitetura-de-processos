import { concatenateResources } from "../../util/resources"
import { pathToRoot } from "../../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

/**
 * Barra superior fixa, no estilo da navegação do Confluence.
 * Recebe outros componentes (ex.: Pesquisa, Tema escuro) para exibir à direita.
 */
interface Options {
  brand: string
  product: string
  components: QuartzComponent[]
}

export default ((opts: Options) => {
  const TopBar: QuartzComponent = (props: QuartzComponentProps) => {
    const home = pathToRoot(props.fileData.slug!)
    return (
      <nav class="sf-topbar" aria-label="Navegação principal">
        <a class="sf-topbar-brand" href={home}>
          <span class="sf-topbar-logo" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
              stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="3" width="7" height="7" rx="1.5" />
              <rect x="14" y="3" width="7" height="7" rx="1.5" />
              <rect x="3" y="14" width="7" height="7" rx="1.5" />
              <path d="M17.5 14v7M14 17.5h7" />
            </svg>
          </span>
          <span class="sf-topbar-name">{opts.brand}</span>
          <span class="sf-topbar-sep" aria-hidden="true"></span>
          <span class="sf-topbar-product">{opts.product}</span>
        </a>
        <div class="sf-topbar-actions">
          {opts.components.map((C) => (
            <C {...props} />
          ))}
        </div>
      </nav>
    )
  }

  // Tema claro como padrão (como no Confluence), respeitando a escolha salva pelo usuário.
  const prescript = `
try {
  if (!localStorage.getItem("theme")) {
    localStorage.setItem("theme", "light")
    document.documentElement.setAttribute("saved-theme", "light")
  }
} catch (e) {}

// Ao abrir uma página, a árvore de páginas rola até o item atual — sem rolar a página inteira.
if (!window.__sfScrollPatch) {
  window.__sfScrollPatch = true
  const original = Element.prototype.scrollIntoView
  Element.prototype.scrollIntoView = function (arg) {
    const list = this.closest(".explorer .explorer-ul")
    if (list) {
      if (list.scrollHeight > list.clientHeight) {
        const delta = this.getBoundingClientRect().top - list.getBoundingClientRect().top
        list.scrollTo({ top: list.scrollTop + delta - list.clientHeight / 3, behavior: "smooth" })
      }
      return
    }
    return original.call(this, arg)
  }
}
`

  TopBar.beforeDOMLoaded = concatenateResources(
    prescript,
    ...opts.components.map((c) => c.beforeDOMLoaded),
  )
  TopBar.afterDOMLoaded = concatenateResources(...opts.components.map((c) => c.afterDOMLoaded))
  TopBar.css = concatenateResources(...opts.components.map((c) => c.css))
  return TopBar
}) satisfies QuartzComponentConstructor<Options>
