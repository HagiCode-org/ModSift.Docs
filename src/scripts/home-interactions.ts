// Interactions of the landing page. Everything degrades: with no JavaScript the page is a static, readable layout,
// and with `prefers-reduced-motion` nothing moves by itself.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches

const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => root.querySelector<T>(selector)
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(selector))
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

export function initHome(): void {
  initReveal()
  initNav()
  initHero()
  initFlow()
  initGames()
  initReport()
  initSeal()
  initTilt()
  initMagnetic()
}

// Fade-and-rise as sections scroll into view.
function initReveal(): void {
  const items = $$("[data-reveal]")
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-in"))
    return
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-in")
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
  )
  items.forEach((item) => observer.observe(item))
}

function initNav(): void {
  const nav = $("[data-nav]")
  if (!nav) return
  const update = () => nav.classList.toggle("is-solid", window.scrollY > 24)
  update()
  window.addEventListener("scroll", update, { passive: true })
}

// Hero: an X-ray lens follows the pointer (or wanders over the sealed mod while nobody is looking).
function initHero(): void {
  const hero = $("[data-hero]")
  const stage = $("[data-stage]")
  const lens = $("[data-lens]")
  const readout = $("[data-lens-readout]")
  const canvas = $<HTMLCanvasElement>("[data-code-canvas]")
  if (!hero || !stage || !lens || !readout || !canvas) return
  const ctx = canvas.getContext("2d")
  if (!ctx) return

  // Where the sealed mod sits in the 1920x1080 artwork, and the object-position the CSS uses for the cover fit.
  const ART = { w: 1920, h: 1080, posX: 0.62, posY: 0.5, cx: 0.66, cy: 0.48, rx: 0.15, ry: 0.15 }
  const IDLE_AFTER = 2800
  let w = 1
  let h = 1
  let visible = true
  let last = 0
  let lastInput = Number.NEGATIVE_INFINITY
  const target = { x: 0, y: 0 }
  const pos = { x: 0, y: 0 }
  let frame = 0
  let raf = 0

  const anchor = () => {
    const scale = Math.max(w / ART.w, h / ART.h)
    const ox = (w - ART.w * scale) * ART.posX
    const oy = (h - ART.h * scale) * ART.posY
    return { x: ox + ART.cx * ART.w * scale, y: oy + ART.cy * ART.h * scale, rx: ART.rx * ART.w * scale, ry: ART.ry * ART.h * scale }
  }

  const columns: Array<{ y: number; speed: number; text: string }> = []
  const GLYPHS = ["4D", "5A", "00", "FF", "1F", "8B", "A0", "C3", "E8", "3C", "7E", "D1", "29", "B6"]
  const TOKENS = ["ldarg.0", "call", "ldstr", "brtrue.s", "stfld", "newobj", "callvirt", "ret", "IL_002A", "IL_0048", "0x004A", "0x001C"]
  const FONT = 12
  const COL = 13
  const resize = () => {
    const rect = stage.getBoundingClientRect()
    w = Math.max(1, rect.width)
    h = Math.max(1, rect.height)
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    columns.length = 0
    for (let x = 0; x < w; x += COL) {
      columns.push({ y: Math.random() * h, speed: 0.6 + Math.random() * 1.6, text: "" })
    }
    const a = anchor()
    if (!Number.isFinite(pos.x) || (pos.x === 0 && pos.y === 0)) {
      pos.x = target.x = a.x
      pos.y = target.y = a.y
    }
  }

  // Colours are read from the tokens (home-tokens.css, brand-tokens.css) on each draw, so a theme switch is picked up.
  const token = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

  const drawCode = (staticFrame = false) => {
    if (!staticFrame) {
      ctx.globalCompositeOperation = "destination-out"
      ctx.globalAlpha = 0.16
      ctx.fillStyle = token("--shade")
      ctx.fillRect(0, 0, w, h)
      ctx.globalAlpha = 1
    }
    ctx.globalCompositeOperation = "source-over"
    ctx.font = `${FONT}px "JetBrains Mono", ui-monospace, monospace`
    const paper = token("--paper")
    const brand = token("--brand")
    const passes = staticFrame ? 40 : 1
    for (let pass = 0; pass < passes; pass += 1) {
      columns.forEach((column, index) => {
        const x = index * COL
        const glyph = Math.random() < 0.06 ? TOKENS[Math.floor(Math.random() * TOKENS.length)] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        const bright = Math.random() < 0.08
        ctx.fillStyle = bright ? paper : brand
        ctx.globalAlpha = bright ? 0.95 : 0.85
        ctx.fillText(glyph.length > 4 ? glyph.slice(0, 3) : glyph, x, column.y)
        column.y += FONT * (staticFrame ? 1.1 : 1) * column.speed * 0.5
        if (column.y > h + 20) column.y = -Math.random() * 120
      })
    }
    ctx.globalAlpha = 1
  }

  const apply = () => {
    stage.style.setProperty("--lx", `${pos.x.toFixed(1)}`)
    stage.style.setProperty("--ly", `${pos.y.toFixed(1)}`)
    stage.style.setProperty("--px", `${(((pos.x / w) - 0.5) * -22).toFixed(2)}`)
    stage.style.setProperty("--py", `${(((pos.y / h) - 0.5) * -14).toFixed(2)}`)
    lens.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`
    readout.textContent = `X ${String(Math.round(pos.x)).padStart(4, "0")} · Y ${String(Math.round(pos.y)).padStart(4, "0")}`
  }

  const tick = (now: number) => {
    raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0
    const idle = now - lastInput > IDLE_AFTER
    if (idle) {
      const a = anchor()
      const t = now / 1000
      target.x = a.x + Math.cos(t * 0.62) * a.rx
      target.y = a.y + Math.sin(t * 0.93) * a.ry
    }
    pos.x += (target.x - pos.x) * (idle ? 0.04 : 0.16)
    pos.y += (target.y - pos.y) * (idle ? 0.04 : 0.16)
    apply()
    frame += 1
    if (frame % 2 === 0 && now - last > 20) {
      drawCode()
      last = now
    }
  }
  const start = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick)
  }

  const onPointer = (event: PointerEvent) => {
    const rect = stage.getBoundingClientRect()
    target.x = clamp(event.clientX - rect.left, 0, rect.width)
    target.y = clamp(event.clientY - rect.top, 0, rect.height)
    lastInput = performance.now()
    hero.classList.add("is-active")
  }

  resize()
  window.addEventListener("resize", resize)
  if (reduceMotion) {
    const a = anchor()
    pos.x = a.x
    pos.y = a.y
    drawCode(true)
    apply()
    // Still interactive without motion: the lens follows the pointer directly.
    hero.addEventListener("pointermove", (event) => {
      onPointer(event)
      pos.x = target.x
      pos.y = target.y
      apply()
    })
    return
  }
  hero.addEventListener("pointermove", onPointer)
  hero.addEventListener("pointerdown", onPointer)
  hero.addEventListener("pointerleave", () => {
    lastInput = performance.now() - IDLE_AFTER + 700
  })
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
    },
    { threshold: 0 },
  ).observe(hero)
  document.addEventListener("visibilitychange", start)
  start()
}

// Flow: the active step follows the scroll position and swaps the screenshot.
function initFlow(): void {
  const section = $("[data-flow]")
  if (!section) return
  const steps = $$("[data-step]", section)
  const shots = $$("[data-shot]", section)
  if (steps.length === 0) return
  let current = 0
  const show = (index: number) => {
    current = index
    steps.forEach((step, i) => step.setAttribute("data-active", i === index ? "true" : "false"))
    shots.forEach((item, i) => item.setAttribute("data-active", i === index ? "true" : "false"))
  }
  if (!("IntersectionObserver" in window)) return
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) show(steps.indexOf(entry.target as HTMLElement))
      }
    },
    { rootMargin: "-42% 0px -42% 0px", threshold: 0 },
  )
  steps.forEach((step) => observer.observe(step))
  steps.forEach((step, i) => step.addEventListener("click", () => i !== current && show(i)))
}

// Games: one panel is open; hover, focus or a tap opens another.
function initGames(): void {
  const wrap = $("[data-panels]")
  if (!wrap) return
  const panels = $$("[data-panel]", wrap)
  const open = (panel: HTMLElement) => panels.forEach((p) => p.setAttribute("aria-expanded", p === panel ? "true" : "false"))
  panels.forEach((panel) => {
    panel.addEventListener("click", () => open(panel))
    panel.addEventListener("focus", () => open(panel))
    if (finePointer) panel.addEventListener("pointerenter", () => open(panel))
  })
}

// Report: four markers that zoom into the screenshot. Without input it tours them once and stops at the first touch.
function initReport(): void {
  const section = $("[data-report]")
  const viewport = $("[data-viewport]", section ?? document)
  const layer = $("[data-zoom-layer]", section ?? document)
  const reset = $("[data-reset]", section ?? document)
  const hint = $("[data-caption-hint]", section ?? document)
  if (!section || !viewport || !layer || !reset || !hint) return

  const ART_W = 1920
  const ART_H = 1080
  const pins = $$("[data-pin]", section)
  const tabs = $$("[data-tab]", section)
  const boxes = $$("[data-box]", section)
  const bodies = $$("[data-caption-body]", section)
  const order = tabs.map((tab) => tab.dataset.tab ?? "")
  let active = ""
  let touched = false
  let timer = 0

  const rectOf = (id: string): [number, number, number, number] | null => {
    const box = boxes.find((b) => b.dataset.box === id)
    if (!box) return null
    const [l, t, ww, hh] = [box.style.left, box.style.top, box.style.width, box.style.height].map((v) => parseFloat(v) / 100)
    return [l * ART_W, t * ART_H, ww * ART_W, hh * ART_H]
  }

  const focus = (id: string) => {
    active = id
    const rect = rectOf(id)
    const vw = viewport.clientWidth
    const vh = viewport.clientHeight
    if (!rect || !vw || !vh) return
    const scale = clamp(Math.min(ART_W / rect[2], ART_H / rect[3]) * 0.8, 1, 2.5)
    const cx = ((rect[0] + rect[2] / 2) / ART_W) * vw
    const cy = ((rect[1] + rect[3] / 2) / ART_H) * vh
    const tx = clamp(vw / 2 - cx * scale, vw - vw * scale, 0)
    const ty = clamp(vh / 2 - cy * scale, vh - vh * scale, 0)
    layer.style.setProperty("--zoom", String(scale))
    layer.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(3)})`
    section.setAttribute("data-zoomed", "true")
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", tab.dataset.tab === id ? "true" : "false"))
    boxes.forEach((box) => box.setAttribute("data-active", box.dataset.box === id ? "true" : "false"))
    pins.forEach((pin) => pin.setAttribute("data-active", pin.dataset.pin === id ? "true" : "false"))
    bodies.forEach((body) => {
      body.hidden = body.dataset.captionBody !== id
    })
    hint.hidden = true
    reset.hidden = false
  }

  const clear = () => {
    active = ""
    layer.style.setProperty("--zoom", "1")
    layer.style.transform = ""
    section.removeAttribute("data-zoomed")
    tabs.forEach((tab) => tab.setAttribute("aria-pressed", "false"))
    boxes.forEach((box) => box.setAttribute("data-active", "false"))
    pins.forEach((pin) => pin.setAttribute("data-active", "false"))
    bodies.forEach((body) => {
      body.hidden = true
    })
    hint.hidden = false
    reset.hidden = true
  }

  const choose = (id: string) => {
    touched = true
    window.clearInterval(timer)
    if (id === active) clear()
    else focus(id)
  }
  pins.forEach((pin) => pin.addEventListener("click", () => choose(pin.dataset.pin ?? "")))
  tabs.forEach((tab) => tab.addEventListener("click", () => choose(tab.dataset.tab ?? "")))
  reset.addEventListener("click", () => {
    touched = true
    window.clearInterval(timer)
    clear()
  })
  window.addEventListener("resize", () => active && focus(active))

  if (reduceMotion || !("IntersectionObserver" in window)) return
  let toured = false
  new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || toured || touched) return
      toured = true
      let index = 0
      timer = window.setInterval(() => {
        if (touched) return window.clearInterval(timer)
        if (index >= order.length) {
          window.clearInterval(timer)
          clear()
          return
        }
        focus(order[index])
        index += 1
      }, 3200)
    },
    { threshold: 0.6 },
  ).observe(viewport)
}

// Seal: flip between the current fingerprint and the one after a mod update.
function initSeal(): void {
  const section = $("[data-seal]")
  const toggle = $<HTMLButtonElement>("[data-switch]", section ?? document)
  const hashText = $("[data-hash-text]", section ?? document)
  const statusText = $("[data-status-text]", section ?? document)
  const line = $("[data-line]", section ?? document)
  if (!section || !toggle || !hashText || !statusText || !line) return

  const HEX = "0123456789abcdef"
  const render = (hash: string) => `${hash} · ${hash} · `
  let anim = 0

  const scramble = (from: string, to: string) => {
    window.cancelAnimationFrame(anim)
    if (reduceMotion) {
      hashText.textContent = render(to)
      return
    }
    const started = performance.now()
    const DURATION = 900
    const step = (now: number) => {
      const progress = clamp((now - started) / DURATION, 0, 1)
      const resolved = Math.floor(progress * to.length * 1.15)
      let out = ""
      for (let i = 0; i < to.length; i += 1) {
        const ch = to[i]
        out += ch === " " || i < resolved ? ch : HEX[Math.floor(Math.random() * 16)]
      }
      hashText.textContent = render(out)
      if (progress < 1) anim = requestAnimationFrame(step)
      else hashText.textContent = render(to)
    }
    anim = requestAnimationFrame(step)
    void from
  }

  toggle.addEventListener("click", () => {
    const changed = toggle.getAttribute("aria-checked") !== "true"
    const data = toggle.dataset
    toggle.setAttribute("aria-checked", changed ? "true" : "false")
    section.setAttribute("data-state", changed ? "changed" : "current")
    statusText.textContent = (changed ? data.changedStatus : data.currentStatus) ?? ""
    line.textContent = (changed ? data.changedLine : data.currentLine) ?? ""
    scramble((changed ? data.currentHash : data.changedHash) ?? "", (changed ? data.changedHash : data.currentHash) ?? "")
  })
}

// Soft 3D tilt that follows the pointer over a framed picture.
function initTilt(): void {
  if (reduceMotion || !finePointer) return
  const attach = (el: HTMLElement, max: number) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect()
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      el.style.setProperty("--rx", `${(-py * max).toFixed(2)}deg`)
      el.style.setProperty("--ry", `${(px * max).toFixed(2)}deg`)
      el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`)
    })
    el.addEventListener("pointerleave", () => {
      el.style.setProperty("--rx", "0deg")
      el.style.setProperty("--ry", "0deg")
    })
  }
  $$("[data-tilt]").forEach((el) => attach(el, 7))
  $$("[data-tilt-soft]").forEach((el) => attach(el, 14))
}

// Buttons lean slightly toward the pointer.
function initMagnetic(): void {
  if (reduceMotion || !finePointer) return
  $$("[data-magnetic]").forEach((el) => {
    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect()
      const dx = (event.clientX - (rect.left + rect.width / 2)) / rect.width
      const dy = (event.clientY - (rect.top + rect.height / 2)) / rect.height
      el.style.transform = `translate(${(dx * 8).toFixed(1)}px, ${(dy * 6).toFixed(1)}px)`
    })
    el.addEventListener("pointerleave", () => {
      el.style.transform = ""
    })
  })
}
