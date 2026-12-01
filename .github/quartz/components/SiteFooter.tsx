import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

/** Rodapé discreto, com links institucionais. */
interface Options {
  text: string
  links: Record<string, string>
}

export default ((opts: Options) => {
  const SiteFooter: QuartzComponent = (_props: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    return (
      <footer class="sf-footer">
        <span>
          © {year} {opts.text}
        </span>
        <ul>
          {Object.entries(opts.links).map(([text, link]) => (
            <li>
              <a href={link}>{text}</a>
            </li>
          ))}
        </ul>
      </footer>
    )
  }
  return SiteFooter
}) satisfies QuartzComponentConstructor<Options>
