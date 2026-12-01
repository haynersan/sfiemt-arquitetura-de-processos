import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"
import { classNames } from "../../util/lang"

/**
 * Título da página. Nas páginas de pasta, mostra o nome real da pasta
 * ("3. Vocabulário do Negócio") em vez de "Pasta: SESI/3.-Vocabulário-do-Negócio".
 */
export default (() => {
  const SmartTitle: QuartzComponent = ({ fileData, allFiles, displayClass }: QuartzComponentProps) => {
    let title = fileData.frontmatter?.title
    const slug = fileData.slug ?? ""
    let isFolder = false

    if (slug.endsWith("/index") && title?.startsWith("Pasta: ")) {
      const folderSlug = slug.slice(0, -"index".length) // ex.: "SESI/3.-Vocabulário-do-Negócio/"
      const depth = folderSlug.split("/").length - 2
      const child = allFiles.find((f) => f.slug?.startsWith(folderSlug) && f.relativePath)
      const name = child?.relativePath?.split("/")[depth]
      if (name) {
        title = name
        isFolder = true
      }
    }

    if (!title) return null
    return (
      <h1 class={classNames(displayClass, "article-title")} data-folder-title={isFolder ? title : undefined}>
        {title}
      </h1>
    )
  }

  // Corrige também o título da aba do navegador nas páginas de pasta
  SmartTitle.afterDOMLoaded = `
document.addEventListener("nav", () => {
  const h = document.querySelector("h1.article-title[data-folder-title]")
  if (h) document.title = h.getAttribute("data-folder-title") + " · Sistema FIEMT"
})
`
  return SmartTitle
}) satisfies QuartzComponentConstructor
