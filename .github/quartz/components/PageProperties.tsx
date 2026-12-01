import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "../types"

/**
 * Propriedades da página (no estilo do "Page Properties" do Confluence).
 * Lê os campos do cabeçalho (frontmatter) da nota e só aparece quando algum existe.
 *
 * Campos reconhecidos (com ou sem acento, maiúsculas ou minúsculas):
 *   status, responsavel, area, versao, revisao, aprovador, codigo
 */

type Field = { label: string; keys: string[] }

const FIELDS: Field[] = [
  { label: "Código", keys: ["codigo", "code", "id_processo"] },
  { label: "Responsável", keys: ["responsavel", "dono", "owner"] },
  { label: "Área", keys: ["area", "gerencia", "unidade"] },
  { label: "Aprovador", keys: ["aprovador", "aprovado_por"] },
  { label: "Versão", keys: ["versao", "version"] },
  { label: "Última revisão", keys: ["revisao", "ultima_revisao", "revisado_em"] },
]

const STATUS_COLORS: Record<string, string> = {
  rascunho: "neutral",
  "em elaboração": "blue",
  "em elaboracao": "blue",
  "em andamento": "blue",
  "em revisão": "purple",
  "em revisao": "purple",
  pendente: "yellow",
  "em validação": "yellow",
  "em validacao": "yellow",
  aprovado: "green",
  vigente: "green",
  publicado: "green",
  concluído: "green",
  concluido: "green",
  obsoleto: "red",
  descontinuado: "red",
  suspenso: "red",
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\s-]+/g, "_")

function pick(fm: Record<string, unknown>, keys: string[]): string | undefined {
  for (const [k, v] of Object.entries(fm)) {
    if (keys.includes(normalize(k)) && v !== null && v !== undefined && `${v}`.trim() !== "") {
      if (Array.isArray(v)) return v.join(", ")
      if (v instanceof Date) return v.toLocaleDateString("pt-BR", { timeZone: "UTC" })
      const text = `${v}`.replace(/^\[\[|\]\]$/g, "")
      const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/)
      return iso ? `${iso[3]}/${iso[2]}/${iso[1]}` : text
    }
  }
  return undefined
}

export const Lozenge = ({ text }: { text: string }) => {
  const color = STATUS_COLORS[text.trim().toLowerCase()] ?? "neutral"
  return <span class={`sf-lozenge sf-lozenge-${color}`}>{text}</span>
}

export default (() => {
  const PageProperties: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const fm = (fileData.frontmatter ?? {}) as Record<string, unknown>
    const status = pick(fm, ["status", "situacao"])
    const rows = FIELDS.map((f) => ({ label: f.label, value: pick(fm, f.keys) })).filter(
      (r) => r.value,
    )
    if (!status && rows.length === 0) return null

    return (
      <div class="sf-props">
        {status && (
          <div class="sf-props-row">
            <span class="sf-props-label">Status</span>
            <span class="sf-props-value">
              <Lozenge text={status} />
            </span>
          </div>
        )}
        {rows.map((r) => (
          <div class="sf-props-row">
            <span class="sf-props-label">{r.label}</span>
            <span class="sf-props-value">{r.value}</span>
          </div>
        ))}
      </div>
    )
  }
  return PageProperties
}) satisfies QuartzComponentConstructor
