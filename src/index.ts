import { createMermaidRenderer } from "@siriusmart/mermaid-isomorphic"
import rehypeMermaid from "@siriusmart/rehype-mermaid"
import { UntypedProcessor, WUnifiedPlugin } from "wp-unified"

const renderer = createMermaidRenderer({
    idleTimeout: 500 // currently hardcoded, TODO: add a onexit event to webpan so we can close the renderer
});

export default class WRemarkRehype extends WUnifiedPlugin {
    apply(processor: UntypedProcessor, options: any): UntypedProcessor {
        if (options === undefined)
            return processor.use(rehypeMermaid, { renderer })
        else
            return processor.use(rehypeMermaid, { renderer, ...options })
    }
}
