// Linked notes open as stacked panes on the right, in the spirit of Andy Matuschak's
// working notes. Opening another note folds the earlier ones into spines.
// The page beneath stays in place; the URL keeps the trail (?note=/a&note=/b).
const stackParam = "note"
const settleMs = 400
let basePath = location.pathname
let stackItems: string[] = []
const paneCache = new Map<string, HTMLElement>()

function stackURL(items: string[]) {
  const url = new URL(location.href)
  url.searchParams.delete(stackParam)
  items.forEach((item) => url.searchParams.append(stackParam, item))
  return url
}

function isNotePath(path: string) {
  return path.startsWith("/") && path !== "/" && !/^\/(?:static|tags|assets|test)(?:\/|$)/i.test(path) && !/:/.test(path) && !/\.(?:png|jpe?g|gif|svg|webp|pdf|css|js|woff2?)$/i.test(path)
}

function slugTitle(path: string) {
  return decodeURIComponent(path.split("/").filter(Boolean).pop() ?? path).replace(/-/g, " ")
}

function stackContainer() {
  return document.querySelector<HTMLElement>("#note-stack")
}

function livePanes(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(":scope > .note-pane:not(.is-leaving)"))
}

function paneIndex(pane: HTMLElement) {
  return stackItems.indexOf(pane.dataset.path ?? "")
}

function closePane(pane: HTMLElement) {
  const index = paneIndex(pane)
  if (index >= 0) changeStack(stackItems.filter((_, i) => i !== index))
}

function closeButton(pane: HTMLElement) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "note-pane-close"
  button.textContent = "×"
  button.addEventListener("click", (event) => {
    event.stopPropagation()
    closePane(pane)
  })
  return button
}

function setTitle(pane: HTMLElement, title: string) {
  pane.setAttribute("aria-label", title)
  pane.querySelector(".note-pane-title")!.textContent = title
  pane.querySelector(".note-pane-content > h1")!.textContent = title
  const restore = pane.querySelector(".note-pane-restore")!
  restore.textContent = title
  restore.setAttribute("aria-label", `Return to ${title}`)
  pane.querySelectorAll(".note-pane-close").forEach((button) => button.setAttribute("aria-label", `Close ${title}`))
}

// The pane shell exists at once; its text streams in when the fetch lands.
function createPane(path: string, title: string) {
  const pane = document.createElement("section")
  pane.className = "note-pane"
  pane.dataset.path = path
  pane.addEventListener("animationend", (event) => {
    if (event.target === pane) pane.dataset.shown = ""
  })
  const spine = document.createElement("div")
  spine.className = "note-pane-spine"
  const restore = document.createElement("button")
  restore.type = "button"
  restore.className = "note-pane-restore"
  restore.addEventListener("click", () => activatePane(paneIndex(pane), true))
  spine.append(closeButton(pane), restore)
  const heading = document.createElement("div")
  heading.className = "note-pane-heading"
  const label = document.createElement("span")
  label.className = "note-pane-title"
  heading.append(label, closeButton(pane))
  const content = document.createElement("div")
  content.className = "note-pane-content"
  content.append(document.createElement("h1"))
  pane.append(spine, heading, content)
  setTitle(pane, title)
  return pane
}

async function loadPane(pane: HTMLElement, path: string) {
  const content = pane.querySelector<HTMLElement>(".note-pane-content")!
  try {
    const response = await fetch(path)
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) throw new Error("Note unavailable")
    const doc = new DOMParser().parseFromString(await response.text(), "text/html")
    const article = doc.querySelector("article")
    if (!article) throw new Error("Note unavailable")
    const parts: Element[] = [article]
    const backlinks = doc.querySelector(".page-footer .backlinks")
    if (backlinks) parts.push(backlinks)
    // Links and media in fetched HTML are relative to that note, not the base page.
    for (const part of parts) {
      for (const element of part.querySelectorAll<HTMLElement>("[href], [src]")) {
        for (const attr of ["href", "src"]) {
          const value = element.getAttribute(attr)
          if (value && !value.startsWith("#")) element.setAttribute(attr, new URL(value, response.url).href)
        }
      }
    }
    content.append(...parts)
    setTitle(pane, doc.querySelector("h1.article-title")?.textContent?.trim() || doc.title || slugTitle(path))
  } catch {
    paneCache.delete(path)
    const message = document.createElement("p")
    message.className = "note-pane-error"
    message.textContent = "Could not load this note. "
    const link = document.createElement("a")
    link.href = path
    link.textContent = "Open it directly"
    message.append(link)
    content.append(message)
  }
  pane.classList.add("is-loaded")
}

function getPane(path: string, hint?: string) {
  let pane = paneCache.get(path)
  if (!pane) {
    pane = createPane(path, hint || slugTitle(path))
    paneCache.set(path, pane)
    void loadPane(pane, path)
  }
  return pane
}

function leavePane(container: HTMLElement, pane: HTMLElement) {
  if (pane.classList.contains("is-leaving")) return
  pane.classList.add("is-leaving")
  pane.setAttribute("inert", "")
  window.setTimeout(() => {
    if (!pane.classList.contains("is-leaving")) return
    pane.remove()
    pane.classList.remove("is-leaving", "is-collapsed")
    pane.removeAttribute("inert")
    delete pane.dataset.shown
    if (!container.querySelector(":scope > .note-pane")) container.classList.remove("has-notes")
  }, settleMs)
}

function revealPane(container: HTMLElement, pane: HTMLElement) {
  if (!pane.isConnected || pane.classList.contains("is-leaving")) return
  const rect = pane.getBoundingClientRect()
  const view = container.getBoundingClientRect()
  if (rect.left < view.left) container.scrollBy({ left: rect.left - view.left, behavior: "smooth" })
  else if (rect.right > view.right) container.scrollBy({ left: rect.right - view.right, behavior: "smooth" })
}

// One expanded pane at a time; the rest fold into spines.
function activatePane(index: number, moveFocus = false) {
  const container = stackContainer()
  if (!container) return
  const panes = livePanes(container)
  if (index < 0 || index >= panes.length) return
  panes.forEach((pane, i) => {
    const collapsed = i !== index
    pane.classList.toggle("is-collapsed", collapsed)
    pane.querySelectorAll(".note-pane-heading, .note-pane-content").forEach((part) => part.toggleAttribute("inert", collapsed))
  })
  const active = panes[index]
  if (moveFocus) active.querySelector<HTMLElement>(".note-pane-heading .note-pane-close")?.focus({ preventScroll: true })
  window.setTimeout(() => revealPane(container, active), settleMs)
}

function renderNoteStack(items: string[], moveFocus = false) {
  const container = stackContainer()
  if (!container) return
  stackItems = [...new Set(items.filter(isNotePath))]
  const panes = stackItems.map((path) => getPane(path))
  for (const child of Array.from(container.children) as HTMLElement[]) {
    if (!panes.includes(child)) leavePane(container, child)
  }
  // Panes that stay open keep their place, so they fold instead of re-rendering.
  let anchor = container.firstElementChild as HTMLElement | null
  for (const pane of panes) {
    while (anchor && anchor !== pane && anchor.classList.contains("is-leaving")) anchor = anchor.nextElementSibling as HTMLElement | null
    if (anchor === pane) anchor = pane.nextElementSibling as HTMLElement | null
    else container.insertBefore(pane, anchor)
    pane.classList.remove("is-leaving")
    pane.removeAttribute("inert")
  }
  if (panes.length) container.classList.add("has-notes")
  activatePane(panes.length - 1, moveFocus)
}

function changeStack(items: string[]) {
  history.pushState({ noteStack: true }, "", stackURL(items))
  renderNoteStack(items, true)
}

function openNote(path: string, fromPane: HTMLElement | null, hint?: string) {
  const existing = stackItems.indexOf(path)
  if (existing >= 0) return activatePane(existing, true)
  getPane(path, hint)
  // From a pane: branch after it. From the page: add to the stack.
  const base = fromPane ? stackItems.slice(0, paneIndex(fromPane) + 1) : stackItems
  changeStack([...base, path])
}

function noteLink(target: EventTarget | null) {
  const link = (target as Element | null)?.closest?.<HTMLAnchorElement>("a[href]")
  if (!link || link.target || link.hasAttribute("download")) return null
  if (!document.querySelector("#quartz-root")?.contains(link) || !link.closest("article, .backlinks")) return null
  return link
}

function linkHint(link: HTMLAnchorElement) {
  // Quartz appends hover previews inside the link; skip their text.
  const text = Array.from(link.childNodes)
    .filter((node) => !(node instanceof Element && node.classList.contains("popover")))
    .map((node) => node.textContent ?? "")
    .join("")
    .trim()
  return text.length > 0 && text.length <= 80 ? text : undefined
}

function notePath(link: HTMLAnchorElement) {
  const url = new URL(link.href)
  if (url.origin !== location.origin || !isNotePath(url.pathname) || url.hash || url.search) return null
  return url.pathname
}

document.addEventListener("nav", () => {
  basePath = location.pathname
  renderNoteStack(new URL(location.href).searchParams.getAll(stackParam))
  // Warm the pane on hover so it opens without waiting on the network.
  const onPointerOver = (event: Event) => {
    const link = noteLink(event.target)
    const path = link && notePath(link)
    if (link && path && path !== location.pathname) getPane(path, linkHint(link))
  }
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = noteLink(event.target)
    if (!link) return
    const rawHref = link.getAttribute("href") || ""
    if (rawHref.startsWith("#")) {
      const pane = link.closest<HTMLElement>(".note-pane")
      if (pane && rawHref.length > 1) {
        const target = pane.querySelector<HTMLElement>(`#${CSS.escape(decodeURIComponent(rawHref.slice(1)))}`)
        if (target) {
          event.preventDefault()
          event.stopPropagation()
          target.scrollIntoView({ block: "start", behavior: "smooth" })
        }
      }
      return
    }
    const path = notePath(link)
    if (!path) return
    event.preventDefault()
    event.stopPropagation()
    // The pane replaces the hover preview; keep it hidden until the pointer leaves.
    link.dataset.paneOpened = ""
    link.addEventListener("mouseleave", () => delete link.dataset.paneOpened, { once: true })
    openNote(path, link.closest<HTMLElement>(".note-pane"), linkHint(link))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !stackItems.length) return
    if (document.querySelector("#search-container.active")) return
    const target = event.target as HTMLElement | null
    if (target?.closest?.("input, textarea, [contenteditable]")) return
    const active = stackContainer()?.querySelector<HTMLElement>(":scope > .note-pane:not(.is-collapsed):not(.is-leaving)")
    if (active) closePane(active)
  }
  const onPopState = (event: PopStateEvent) => {
    if (location.pathname !== basePath) return
    event.stopImmediatePropagation()
    renderNoteStack(new URL(location.href).searchParams.getAll(stackParam))
  }
  document.addEventListener("pointerover", onPointerOver, { passive: true })
  document.addEventListener("focusin", onPointerOver)
  document.addEventListener("click", onClick, true)
  window.addEventListener("keydown", onKeyDown, true)
  window.addEventListener("popstate", onPopState, true)
  window.addCleanup(() => {
    document.removeEventListener("pointerover", onPointerOver)
    document.removeEventListener("focusin", onPointerOver)
    document.removeEventListener("click", onClick, true)
    window.removeEventListener("keydown", onKeyDown, true)
    window.removeEventListener("popstate", onPopState, true)
  })
})
