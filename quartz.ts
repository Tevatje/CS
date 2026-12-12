import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { GlossaryLinker } from "./quartz/plugins/transformers/glossaryLinker"

const config = await loadQuartzConfig()

// Auto-link the first occurrence of every term from content/Woordenlijst.md on each page.
// Inserted right before Quartz's built-in Links transformer so relative URLs, hover popovers,
// Backlinks, and Graph View edges are generated automatically.
const glossaryPlugin = GlossaryLinker({
  glossaryFile: "Woordenlijst.md",
  minTermLength: 2,
  skipIndexPages: true,
})
const linksIdx = config.plugins.transformers.findIndex((t) => t.name === "Links")
if (linksIdx !== -1) {
  config.plugins.transformers.splice(linksIdx, 0, glossaryPlugin)
} else {
  config.plugins.transformers.push(glossaryPlugin)
}

export default config
export const layout = await loadQuartzLayout()
