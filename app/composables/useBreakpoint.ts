import { computed, onMounted, onUnmounted } from "vue"

let activeListeners = 0
let resizeHandler: (() => void) | null = null

export const useBreakpoint = () => {
  const width = useState<number>("breakpoint-width", () => 0)
  const isClientReady = useState<boolean>("breakpoint-ready", () => false)

  const update = () => {
    if (!import.meta.client) return
    width.value = window.innerWidth
  }

  onMounted(() => {
    update()
    isClientReady.value = true
    if (activeListeners === 0) {
      resizeHandler = update
      window.addEventListener("resize", resizeHandler, { passive: true })
    }
    activeListeners++
  })

  onUnmounted(() => {
    if (!import.meta.client) return
    activeListeners = Math.max(0, activeListeners - 1)
    if (activeListeners === 0 && resizeHandler) {
      window.removeEventListener("resize", resizeHandler)
      resizeHandler = null
    }
  })

  return {
    width,
    isClientReady,

    xs: computed(() => width.value < 640),
    sm: computed(() => width.value >= 640 && width.value < 768),
    md: computed(() => width.value >= 768 && width.value < 1024),
    lg: computed(() => width.value >= 1024 && width.value < 1280),
    xl: computed(() => width.value >= 1280 && width.value < 1536),
    xxl: computed(() => width.value >= 1536),

    smAndUp: computed(() => width.value >= 640),
    mdAndUp: computed(() => width.value >= 768),
    lgAndUp: computed(() => width.value >= 1024),

    smAndDown: computed(() => width.value < 768),
    mdAndDown: computed(() => width.value < 1024),
    lgAndDown: computed(() => width.value < 1280),

    mobile: computed(() => width.value < 768),
    tablet: computed(() => width.value >= 768 && width.value < 1024),
    desktop: computed(() => width.value >= 1024),
  }
}
