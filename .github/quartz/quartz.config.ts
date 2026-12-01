import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Configuração do site — tema "Confluence" do Sistema FIEMT.
 * Este arquivo substitui o quartz.config.ts padrão durante a publicação
 * (ver .github/workflows/pages.yml).
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Arquitetura de Processos",
    pageTitleSuffix: " · Sistema FIEMT",
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "pt-BR",
    baseUrl: "haynersan.github.io/sfiemt-arquitetura-de-processos",
    ignorePatterns: [
      "private",
      "templates",
      "Assets/Templates",
      ".obsidian",
      ".github",
      "**/.DS_Store",
      "**/*.canvas",
      "AGENTS.md",
      "README.md",
      "pages.yml",
    ],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Inter",
        body: "Inter",
        code: "JetBrains Mono",
      },
      colors: {
        // Paleta inspirada nos tokens de design da Atlassian
        lightMode: {
          light: "#FFFFFF", // fundo
          lightgray: "#DCDFE4", // bordas
          gray: "#626F86", // texto secundário
          darkgray: "#172B4D", // texto
          dark: "#172B4D", // títulos
          secondary: "#0C66E4", // links / cor da marca
          tertiary: "#0055CC", // hover
          highlight: "rgba(9, 30, 66, 0.06)",
          textHighlight: "#F8E6A0",
        },
        darkMode: {
          light: "#1D2125",
          lightgray: "#38414A",
          gray: "#8C9BAB",
          darkgray: "#B6C2CF",
          dark: "#DEE4EA",
          secondary: "#579DFF",
          tertiary: "#85B8FF",
          highlight: "rgba(161, 189, 217, 0.08)",
          textHighlight: "#7F5F01",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
