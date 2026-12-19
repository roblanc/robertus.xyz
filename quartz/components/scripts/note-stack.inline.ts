// Linked notes open as stacked panes on the right, in the spirit of Andy Matuschak's
// working notes. Opening another note keeps the earlier ones as collapsed spines.
// The page beneath stays in place; the URL keeps the trail (?note=/a&note=/b).
const stackParam = "note"
let stackVersion = 0
let basePath = location.pathname
let stackItems: string[] = []
const paneCache = new Map<string, Promise<HTMLElement>>()

function stackURL(items: string[]) {
  const url = new URL(location.href)
  url.searchParams.delete(stackParam)
  items.forEach((item) => url.searchParams.append(stackParam, item))
  return url
}

function isNotePath(path: string) {
  return path.startsWith("/") && path !== "/" && !/^\/(?:static|tags|assets|test)(?:\/|$)/i.test(path) && !/:/.test(path) && !/\.(?:png|jpe?g|gif|svg|webp|pdf|css|js|woff2?)$/i.test(path)
}

function stackContainer() {
  return document.querySelector<HTMLElement>("#note-stack")
}

function paneIndex(pane: HTMLElement) {
  return stackItems.indexOf(pane.dataset.path ?? "")
}

function closePane(pane: HTMLElement) {
  const index = paneIndex(pane)
  if (index >= 0) changeStack(stackItems.filter((_, i) => i !== index))
}

function newPane(path: string, title: string) {
  const pane = document.createElement("section")
  pane.className = "note-pane"
  pane.dataset.path = path
  pane.setAttribute("aria-label", title)
  // Slide in once; panes that stay open should not replay the entrance.
  pane.addEventListener("animationend", (event) => {
    if (event.target === pane) pane.dataset.shown = ""
  })
  const heading = document.createElement("div")
  heading.className = "note-pane-heading"
  const label = document.createElement("span")
  label.className = "note-pane-title"
  label.textContent = title
  const spine = document.createElement("button")
  spine.type = "button"
  spine.className = "note-pane-restore"
  spine.textContent = title
  spine.setAttribute("aria-label", `Return to ${title}`)
  spine.addEventListener("click", () => activatePane(paneIndex(pane), true))
  const close = document.createElement("button")
  close.type = "button"
  close.className = "note-pane-close"
  close.setAttribute("aria-label", `Close ${title}`)
  close.textContent = "×"
  close.addEventListener("click", () => closePane(pane))
  heading.append(label, spine, close)
  pane.append(heading)
  return pane
}

async function buildPane(path: string) {
  const response = await fetch(path)
  if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) throw new Error("Note unavailable")
  const doc = new DOMParser().parseFromString(await response.text(), "text/html")
  const article = doc.querySelector("article")
  if (!article) throw new Error("Note unavailable")
  const title = doc.querySelector("h1.article-title")?.textContent?.trim() || doc.title
  const pane = newPane(path, title)
  const content = document.createElement("div")
  content.className = "note-pane-content"
  const titleElement = document.createElement("h1")
  titleElement.textContent = title
  content.append(titleElement, article)
  // Links and media in fetched HTML are relative to that note, not the base page.
  for (const element of content.querySelectorAll<HTMLElement>("[href], [src]")) {
    for (const attr of ["href", "src"]) {
      const value = element.getAttribute(attr)
      if (value && !value.startsWith("#")) element.setAttribute(attr, new URL(value, response.url).href)
    }
  }
  const backlinks = doc.querySelector(".page-footer .backlinks")
  if (backlinks) {
    for (const link of backlinks.querySelectorAll<HTMLAnchorElement>("a[href]")) link.href = new URL(link.getAttribute("href")!, response.url).href
    content.append(backlinks)
  }
  pane.append(content)
  return pane
}

function errorPane(path: string) {
  const pane = newPane(path, "Unavailable note")
  pane.classList.add("note-pane-error")
  const content = document.createElement("div")
  content.className = "note-pane-content"
  content.textContent = "Could not load this note. "
  const link = document.createElement("a")
  link.href = path
  link.textContent = "Open note"
  content.append(link)
  pane.append(content)
  return pane
}

function getPane(path: string) {
  let pane = paneCache.get(path)
  if (!pane) {
    pane = buildPane(path)
    paneCache.set(path, pane)
    pane.catch(() => paneCache.delete(path))
  }
  return pane.catch(() => errorPane(path))
}

// One expanded pane at a time; the rest fold into spines.
function activatePane(index: number, moveFocus = false) {
  const container = stackContainer()
  if (!container) return
  const panes = Array.from(container.querySelectorAll<HTMLElement>(":scope > .note-pane"))
  if (index < 0 || index >= panes.length) return
  panes.forEach((pane, i) => {
    const collapsed = i !== index
    pane.classList.toggle("is-collapsed", collapsed)
    pane.querySelector(".note-pane-content")?.toggleAttribute("inert", collapsed)
  })
  if (moveFocus) panes[index].querySelector<HTMLElement>(".note-pane-close")?.focus({ preventScroll: true })
}

async function renderNoteStack(items: string[], moveFocus = false) {
  const container = stackContainer()
  if (!container) return
  const version = ++stackVersion
  stackItems = [...new Set(items.filter(isNotePath))]
  const panes = await Promise.all(stackItems.map(getPane))
  if (version !== stackVersion || !container.isConnected) return
  // Keep panes that stay open in place so they collapse instead of re-rendering.
  for (const child of Array.from(container.children)) {
    if (!panes.includes(child as HTMLElement)) child.remove()
  }
  panes.forEach((pane, i) => {
    if (container.children[i] !== pane) container.insertBefore(pane, container.children[i] ?? null)
  })
  container.classList.toggle("has-notes", panes.length > 0)
  activatePane(panes.length - 1, moveFocus)
  container.scrollLeft = container.scrollWidth
}

function changeStack(items: string[]) {
  history.pushState({ noteStack: true }, "", stackURL(items))
  void renderNoteStack(items, true)
}

function openNote(path: string, fromPane: HTMLElement | null) {
  const existing = stackItems.indexOf(path)
  if (existing >= 0) return activatePane(existing, true)
  // From a pane: branch after it. From the page: add to the stack.
  const base = fromPane ? stackItems.slice(0, paneIndex(fromPane) + 1) : stackItems
  changeStack([...base, path])
}

document.addEventListener("nav", () => {
  basePath = location.pathname
  void renderNoteStack(new URL(location.href).searchParams.getAll(stackParam))
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = (event.target as Element)?.closest<HTMLAnchorElement>("a[href]")
    if (!link || link.target || link.hasAttribute("download")) return
    const root = document.querySelector("#quartz-root")
    if (!root?.contains(link) || !link.closest("article, .backlinks")) return
    const rawHref = link.getAttribute("href") || ""
    if (rawHref.startsWith("#")) {
      const pane = link.closest<HTMLElement>(".note-pane")
      if (pane && rawHref.length > 1) {
        const target = pane.querySelector<HTMLElement>(`#${CSS.escape(decodeURIComponent(rawHref.slice(1)))}`)
        if (target) {
          event.preventDefault()
          event.stopPropagation()
          target.scrollIntoView({ block: "start" })
        }
      }
      return
    }
    const url = new URL(link.href)
    if (url.origin !== location.origin || !isNotePath(url.pathname) || url.hash || url.search) return
    event.preventDefault()
    event.stopPropagation()
    openNote(url.pathname, link.closest<HTMLElement>(".note-pane"))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !stackItems.length) return
    if (document.querySelector("#search-container.active")) return
    const target = event.target as HTMLElement | null
    if (target?.closest?.("input, textarea, [contenteditable]")) return
    const active = stackContainer()?.querySelector<HTMLElement>(":scope > .note-pane:not(.is-collapsed)")
    if (active) closePane(active)
  }
  const onPopState = (event: PopStateEvent) => {
    if (location.pathname !== basePath) return
    event.stopImmediatePropagation()
    void renderNoteStack(new URL(location.href).searchParams.getAll(stackParam))
  }
  document.addEventListener("click", onClick, true)
  window.addEventListener("keydown", onKeyDown, true)
  window.addEventListener("popstate", onPopState, true)
  window.addCleanup(() => {
    stackVersion++
    document.removeEventListener("click", onClick, true)
    window.removeEventListener("keydown", onKeyDown, true)
    window.removeEventListener("popstate", onPopState, true)
  })
})
