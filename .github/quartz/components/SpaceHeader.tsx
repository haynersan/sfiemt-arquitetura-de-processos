import { pathToRoot } from "../../util/path"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

/**
 * Cabeçalho do "espaço" na barra lateral, como no Confluence:
 * avatar com as iniciais, nome do espaço e um atalho para a visão geral.
 */
interface Options {
  name: string
  subtitle: string
  initials: string
}

export default ((opts: Options) => {
  const SpaceHeader: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const home = pathToRoot(fileData.slug!)
    const isHome = fileData.slug === "index"
    return (
      <div class="sf-space">
        <a class="sf-space-id" href={home}>
          <span class="sf-space-avatar" aria-hidden="true">
            {opts.initials}
          </span>
          <span class="sf-space-text">
            <span class="sf-space-name">{opts.name}</span>
            <span class="sf-space-sub">{opts.subtitle}</span>
          </span>
        </a>
        <a class={`sf-space-link${isHome ? " active" : ""}`} href={home}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
          </svg>
          Visão geral
        </a>
      </div>
    )
  }
  return SpaceHeader
}) satisfies QuartzComponentConstructor<Options>
