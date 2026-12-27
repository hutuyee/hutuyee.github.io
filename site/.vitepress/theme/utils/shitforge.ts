export interface ProviderOption {
  value: string
  label: string
  hint: string
}

export const ITEM_PROVIDERS: ProviderOption[] = [
  { value: 'ni:', label: 'NeigeItems', hint: 'ni:物品ID' },
  { value: 'mm:', label: 'MythicMobs', hint: 'mm:物品ID' },
  { value: 'ia:', label: 'ItemsAdder', hint: 'ia:namespace:id' },
  { value: 'ox:', label: 'Oraxen', hint: 'ox:item_id' },
  { value: 'nx:', label: 'Nexo', hint: 'nx:item_id' },
  { value: 'mmo:', label: 'MMOItems', hint: 'mmo:TYPE:ID' },
  { value: 'ce:', label: 'CraftEngine', hint: 'ce:namespace:id' },
  { value: 'sxi:', label: 'SX-Item', hint: 'sxi:item_key' },
  { value: 'minecraft:', label: 'Minecraft', hint: 'minecraft:IRON_SWORD' },
]

export interface RecipeMaterialDraft {
  provider: string
  id: string
  amount: number
  displayName: string
}

export interface CurrencyDraft {
  key: string
  amount: number
}

export interface RecipeDraft {
  id: string
  enabled: boolean
  page: number
  priority: number
  permission: string
  displayProvider: string
  displayId: string
  displayName: string
  displayLore: string
  money: number
  points: number
  currencies: CurrencyDraft[]
  materials: RecipeMaterialDraft[]
  outProvider: string
  outId: string
  outAmount: number
  guiFile: string
  guiFileTouched: boolean
  successSound: string
  failSound: string
}

export interface ButtonDraft {
  slot: number
  provider: string
  id: string
  data: string
  cmd: string
  name: string
  appendLore: string
}

export interface FillerDraft {
  enabled: boolean
  provider: string
  id: string
  data: string
  cmd: string
  name: string
}

export interface RecipeGuiDraft {
  file: string
  fileTouched: boolean
  rows: number
  title: string
  outputSlot: number
  outputLore: string
  materialsSlots: string
  materialsLore: string
  materialsEnough: string
  materialsMissing: string
  forgeBtn: ButtonDraft
  backBtn: ButtonDraft
  filler: FillerDraft
}

export interface MainGuiDraft {
  title: string
  rows: number
  recipeSlots: string
  prevSlot: number
  nextSlot: number
  infoSlot: number
  fillerProvider: string
  fillerId: string
  fillerName: string
  appendLore: string
  materialLine: string
  currencyLine: string
  materialEnough: string
  materialMissing: string
  moneyEnough: string
  moneyMissing: string
  moneyDisabled: string
}

export interface WorkspaceEntry {
  key: string
  recipe: RecipeDraft
  gui: RecipeGuiDraft
}

export interface ValidationIssue {
  severity: 'error' | 'warn'
  zh: string
  en: string
}

export interface ColoredSegment {
  text: string
  color: string
  bold: boolean
  italic: boolean
  underline: boolean
  strike: boolean
}

export function createDefaultRecipe(): RecipeDraft {
  return {
    id: 'example_sword',
    enabled: true,
    page: 1,
    priority: 10,
    permission: '',
    displayProvider: '',
    displayId: '',
    displayName: '&d精炼铁剑示例',
    displayLore: '&8配置示例 / 可按需修改',
    money: 20,
    points: 0,
    currencies: [],
    materials: [
      { provider: 'minecraft:', id: 'IRON_INGOT', amount: 2, displayName: '&f铁锭' },
      { provider: 'minecraft:', id: 'STICK', amount: 1, displayName: '&f木棍' },
    ],
    outProvider: 'minecraft:',
    outId: 'IRON_SWORD',
    outAmount: 1,
    guiFile: 'example_sword.yml',
    guiFileTouched: false,
    successSound: '',
    failSound: '',
  }
}

export function createDefaultRecipeGui(): RecipeGuiDraft {
  return {
    file: 'example_sword.yml',
    fileTouched: false,
    rows: 4,
    title: '&8锻造 - {recipe_name}',
    outputSlot: 4,
    outputLore: '\n&6★ &7展示 Lore 不会污染实际发放物品。',
    materialsSlots: '11-15',
    materialsLore: '\n&7需要: &f{required}\n&7拥有: &f{owned}\n{material-status}',
    materialsEnough: '&a✔ 材料足够',
    materialsMissing: '&c✘ 材料不足',
    forgeBtn: {
      slot: 22,
      provider: 'minecraft:',
      id: 'ANVIL',
      data: '',
      cmd: '',
      name: '&6点击锻造',
      appendLore: '\n&7金币: &6{money}\n&7余额: &6{balance}\n{money-status}\n\n&e点击执行原子锻造',
    },
    backBtn: {
      slot: 27,
      provider: 'minecraft:',
      id: 'ARROW',
      data: '',
      cmd: '',
      name: '&a返回锻造列表',
      appendLore: '',
    },
    filler: {
      enabled: true,
      provider: 'minecraft:',
      id: 'BLUE_STAINED_GLASS_PANE',
      data: '',
      cmd: '',
      name: ' ',
    },
  }
}

export function createDefaultMainGui(): MainGuiDraft {
  return {
    title: '&8锻造台',
    rows: 6,
    recipeSlots: '10-16,19-25,28-34,37-43',
    prevSlot: 45,
    nextSlot: 53,
    infoSlot: 49,
    fillerProvider: 'minecraft:',
    fillerId: 'GRAY_STAINED_GLASS_PANE',
    fillerName: ' ',
    appendLore: '\n&8&m--------------------\n&e锻造材料\n{materials}\n\n&e金币 &6{money} &7| 余额 &6{balance}\n{money-status}\n\n&a左键点击进入锻造界面\n&8&m--------------------',
    materialLine: '&7- {status} &f{material_name} &8x&f{required} &7(拥有 {owned})',
    currencyLine: '&7- {status} &f{currency} &6{cost} &7(余额 {balance})',
    materialEnough: '&a✔',
    materialMissing: '&c✘',
    moneyEnough: '&a✔ 金币足够',
    moneyMissing: '&c✘ 金币不足',
    moneyDisabled: '&7无需金币',
  }
}

export function cleanId(raw: string): string {
  return String(raw || '').trim().replace(/[\\/:*?"<>|]/g, '_') || 'recipe'
}

export function ensureYml(name: string, fallbackId: string): string {
  const cleaned = String(name || '').trim().replace(/[\\/:*?"<>|]/g, '_')
  if (!cleaned) return `${cleanId(fallbackId)}.yml`
  return /\.yml$/i.test(cleaned) ? cleaned : `${cleaned}.yml`
}

export function escYaml(value: unknown): string {
  return '"' + String(value ?? '')
    .replace(/\\/g, '\\\\')
    .replace(/"/g, '\\"')
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n') + '"'
}

export function splitLines(text: string): string[] {
  return String(text || '').replace(/\r/g, '').split('\n')
}

export function parseSlots(expression: string, maxSize: number): number[] {
  const seen = new Set<number>()
  for (const rawPart of String(expression || '').split(',')) {
    const part = rawPart.trim()
    if (!part) continue
    const dash = part.indexOf('-')
    if (dash > 0 && dash < part.length - 1) {
      const a = Number(part.slice(0, dash).trim())
      const b = Number(part.slice(dash + 1).trim())
      if (Number.isInteger(a) && Number.isInteger(b)) {
        const from = Math.max(0, Math.min(a, b))
        const to = Math.min(maxSize - 1, Math.max(a, b))
        for (let i = from; i <= to; i++) seen.add(i)
      }
    } else {
      const n = Number(part)
      if (Number.isInteger(n) && n >= 0 && n < maxSize) seen.add(n)
    }
  }
  return Array.from(seen)
}

export function compressSlots(slots: Iterable<number>): string {
  const sorted = Array.from(new Set(slots)).sort((a, b) => a - b)
  if (!sorted.length) return ''
  const parts: string[] = []
  let start = sorted[0]
  let prev = sorted[0]
  for (let i = 1; i <= sorted.length; i++) {
    const curr = sorted[i]
    if (curr === prev + 1) {
      prev = curr
      continue
    }
    parts.push(start === prev ? String(start) : `${start}-${prev}`)
    start = curr
    prev = curr
  }
  return parts.join(',')
}

export function clampRows(rows: number): number {
  const n = Math.floor(Number(rows) || 5)
  return Math.max(1, Math.min(6, n))
}

export function computeEmptySlots(gui: RecipeGuiDraft): number[] {
  const size = clampRows(gui.rows) * 9
  const occupied = new Set<number>(parseSlots(gui.materialsSlots, size))
  if (gui.outputSlot >= 0 && gui.outputSlot < size) occupied.add(gui.outputSlot)
  if (gui.forgeBtn.slot >= 0 && gui.forgeBtn.slot < size) occupied.add(gui.forgeBtn.slot)
  if (gui.backBtn.slot >= 0 && gui.backBtn.slot < size) occupied.add(gui.backBtn.slot)
  const empty: number[] = []
  for (let i = 0; i < size; i++) {
    if (!occupied.has(i)) empty.push(i)
  }
  return empty
}

export function buildRecipeYaml(recipe: RecipeDraft): string {
  const id = cleanId(recipe.id)
  const lines: string[] = [
    '# ShitForge recipe',
    `id: ${escYaml(id)}`,
    `enabled: ${recipe.enabled ? 'true' : 'false'}`,
    `page: ${Math.max(1, Math.floor(Number(recipe.page) || 1))}`,
    `priority: ${Math.floor(Number(recipe.priority) || 0)}`,
    `permission: ${escYaml(recipe.permission.trim())}`,
    '',
  ]

  const hasDisplayItem = recipe.displayProvider && recipe.displayId.trim()
  const hasDisplayName = recipe.displayName.trim().length > 0
  const hasDisplayLore = recipe.displayLore.length > 0 && recipe.displayLore.trim().length > 0
  if (hasDisplayItem || hasDisplayName || hasDisplayLore) {
    lines.push('display:')
    if (hasDisplayItem) lines.push(`  item: ${escYaml(recipe.displayProvider + recipe.displayId.trim())}`)
    if (hasDisplayName) lines.push(`  name: ${escYaml(recipe.displayName)}`)
    if (hasDisplayLore) {
      lines.push('  append-lore:')
      for (const l of splitLines(recipe.displayLore)) lines.push(`    - ${escYaml(l)}`)
    }
    lines.push('')
  }

  lines.push('cost:')
  lines.push(`  money: ${Math.max(0, Number(recipe.money) || 0)}`)
  if ((Number(recipe.points) || 0) > 0) {
    lines.push(`  points: ${Math.max(0, Math.floor(Number(recipe.points) || 0))}`)
  }
  const extraCurrencies = recipe.currencies.filter(c => c.key.trim() && Number(c.amount) > 0)
  if (extraCurrencies.length) {
    lines.push('  currencies:')
    for (const c of extraCurrencies) {
      lines.push(`    ${escYaml(c.key.trim())}: ${Math.max(0, Number(c.amount) || 0)}`)
    }
  }
  lines.push('')

  lines.push('materials:')
  if (!recipe.materials.length) {
    lines.push('  []')
  } else {
    for (const mat of recipe.materials) {
      lines.push(`  - item: ${escYaml(mat.provider + mat.id.trim())}`)
      lines.push(`    amount: ${Math.max(1, Math.floor(Number(mat.amount) || 1))}`)
      if (mat.displayName.trim()) {
        lines.push(`    display-name: ${escYaml(mat.displayName)}`)
      }
    }
  }
  lines.push('')

  lines.push('output:')
  lines.push(`  item: ${escYaml(recipe.outProvider + recipe.outId.trim())}`)
  lines.push(`  amount: ${Math.max(1, Math.floor(Number(recipe.outAmount) || 1))}`)
  lines.push('')

  if (recipe.successSound.trim() || recipe.failSound.trim()) {
    lines.push('sound:')
    if (recipe.successSound.trim()) lines.push(`  success: ${escYaml(recipe.successSound.trim())}`)
    if (recipe.failSound.trim()) lines.push(`  fail: ${escYaml(recipe.failSound.trim())}`)
    lines.push('')
  }

  lines.push(`gui-file: ${escYaml(ensureYml(recipe.guiFile, id))}`)
  return lines.join('\n') + '\n'
}

function pushItemMetaFields(lines: string[], prefix: string, data: string, cmd: string) {
  if (data.trim() !== '' && Number.isFinite(Number(data))) {
    lines.push(`${prefix}data: ${Math.max(0, Math.floor(Number(data)))}`)
  }
  if (cmd.trim() !== '' && Number.isFinite(Number(cmd))) {
    lines.push(`${prefix}custom-model-data: ${Math.floor(Number(cmd))}`)
  }
}

export function buildRecipeGuiYaml(gui: RecipeGuiDraft): string {
  const rows = clampRows(gui.rows)
  const lines: string[] = [
    '# Overrides gui/forge-default.yml; omitted fields inherit defaults.',
    `rows: ${rows}`,
    `title: ${escYaml(gui.title)}`,
    '',
    'output:',
    `  slot: ${Math.max(0, Math.floor(Number(gui.outputSlot) || 0))}`,
  ]
  if (gui.outputLore.length > 0) {
    lines.push('  append-lore:')
    for (const l of splitLines(gui.outputLore)) lines.push(`    - ${escYaml(l)}`)
  }
  lines.push('')

  lines.push('materials:')
  lines.push(`  slots: ${escYaml(gui.materialsSlots.trim())}`)
  if (gui.materialsLore.length > 0) {
    lines.push('  append-lore:')
    for (const l of splitLines(gui.materialsLore)) lines.push(`    - ${escYaml(l)}`)
  }
  if (gui.materialsEnough.trim()) lines.push(`  enough: ${escYaml(gui.materialsEnough)}`)
  if (gui.materialsMissing.trim()) lines.push(`  missing: ${escYaml(gui.materialsMissing)}`)
  lines.push('')

  lines.push('forge-button:')
  lines.push(`  slot: ${Math.max(0, Math.floor(Number(gui.forgeBtn.slot) || 0))}`)
  lines.push(`  item: ${escYaml(gui.forgeBtn.provider + gui.forgeBtn.id.trim())}`)
  pushItemMetaFields(lines, '  ', gui.forgeBtn.data, gui.forgeBtn.cmd)
  if (gui.forgeBtn.name.length > 0) lines.push(`  name: ${escYaml(gui.forgeBtn.name)}`)
  if (gui.forgeBtn.appendLore.trim().length > 0) {
    lines.push('  append-lore:')
    for (const l of splitLines(gui.forgeBtn.appendLore)) lines.push(`    - ${escYaml(l)}`)
  }
  lines.push('  action: forge')
  lines.push('')

  lines.push('back-button:')
  lines.push(`  slot: ${Math.max(0, Math.floor(Number(gui.backBtn.slot) || 0))}`)
  lines.push(`  item: ${escYaml(gui.backBtn.provider + gui.backBtn.id.trim())}`)
  pushItemMetaFields(lines, '  ', gui.backBtn.data, gui.backBtn.cmd)
  if (gui.backBtn.name.length > 0) lines.push(`  name: ${escYaml(gui.backBtn.name)}`)
  if (gui.backBtn.appendLore.trim().length > 0) {
    lines.push('  append-lore:')
    for (const l of splitLines(gui.backBtn.appendLore)) lines.push(`    - ${escYaml(l)}`)
  }
  lines.push('  action: back')

  if (gui.filler.enabled) {
    const empty = computeEmptySlots(gui)
    if (empty.length) {
      lines.push('')
      lines.push('custom-items:')
      lines.push('  border:')
      lines.push(`    slots: ${escYaml(compressSlots(empty))}`)
      lines.push(`    item: ${escYaml(gui.filler.provider + gui.filler.id.trim())}`)
      pushItemMetaFields(lines, '    ', gui.filler.data, gui.filler.cmd)
      lines.push(`    name: ${escYaml(gui.filler.name)}`)
      lines.push('    action: none')
    }
  }

  return lines.join('\n') + '\n'
}

export function buildMainGuiYaml(main: MainGuiDraft): string {
  const rows = clampRows(main.rows)
  const size = rows * 9
  const occupied = new Set<number>(parseSlots(main.recipeSlots, size))
  if (main.infoSlot >= 0 && main.infoSlot < size) occupied.add(main.infoSlot)
  const fillerSlots: number[] = []
  for (let i = 0; i < size; i++) {
    if (!occupied.has(i)) fillerSlots.push(i)
  }

  const lines: string[] = [
    '# ShitForge main GUI (first layer)',
    `title: ${escYaml(main.title)}`,
    `rows: ${rows}`,
    `recipe-slots: ${escYaml(main.recipeSlots.trim())}`,
    '',
    'recipe-icon:',
    '  append-lore:',
  ]
  for (const l of splitLines(main.appendLore)) lines.push(`    - ${escYaml(l)}`)
  lines.push(`  material-line: ${escYaml(main.materialLine)}`)
  lines.push(`  currency-line: ${escYaml(main.currencyLine)}`)
  lines.push(`  material-enough: ${escYaml(main.materialEnough)}`)
  lines.push(`  material-missing: ${escYaml(main.materialMissing)}`)
  lines.push(`  money-enough: ${escYaml(main.moneyEnough)}`)
  lines.push(`  money-missing: ${escYaml(main.moneyMissing)}`)
  lines.push(`  money-disabled: ${escYaml(main.moneyDisabled)}`)
  lines.push('')
  lines.push('previous-page:')
  lines.push(`  slot: ${Math.max(-1, Math.floor(Number(main.prevSlot) || -1))}`)
  lines.push('  item: "minecraft:ARROW"')
  lines.push('  name: "&a上一页"')
  lines.push('  append-lore:')
  lines.push('    - "&7当前 {page}/{pages}"')
  lines.push('  action: previous')
  lines.push('')
  lines.push('next-page:')
  lines.push(`  slot: ${Math.max(-1, Math.floor(Number(main.nextSlot) || -1))}`)
  lines.push('  item: "minecraft:ARROW"')
  lines.push('  name: "&a下一页"')
  lines.push('  append-lore:')
  lines.push('    - "&7当前 {page}/{pages}"')
  lines.push('  action: next')
  lines.push('')
  lines.push('custom-items:')
  if (fillerSlots.length) {
    lines.push('  filler:')
    lines.push(`    slots: ${escYaml(compressSlots(fillerSlots))}`)
    lines.push(`    item: ${escYaml(main.fillerProvider + main.fillerId.trim())}`)
    lines.push(`    name: ${escYaml(main.fillerName)}`)
    lines.push('    action: none')
  }
  if (main.infoSlot >= 0 && main.infoSlot < size) {
    lines.push('  info:')
    lines.push(`    slots: ${escYaml(String(main.infoSlot))}`)
    lines.push('    item: "minecraft:ANVIL"')
    lines.push('    name: "&6锻造说明"')
    lines.push('    append-lore:')
    lines.push('      - "&7第一层直接显示所需材料与货币。"')
    lines.push('      - "&7点击产物后进入独立配方锻造界面。"')
    lines.push('    action: none')
  }
  return lines.join('\n') + '\n'
}

export function validateDraft(recipe: RecipeDraft, gui: RecipeGuiDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const rows = clampRows(gui.rows)
  const size = rows * 9

  if (!recipe.id.trim()) {
    issues.push({ severity: 'error', zh: '配方 ID 不能为空', en: 'Recipe ID cannot be empty' })
  }
  if (!recipe.outId.trim()) {
    issues.push({ severity: 'error', zh: '产物物品 ID 不能为空', en: 'Output item ID cannot be empty' })
  } else if (recipe.outProvider === 'mmo:' && !recipe.outId.includes(':')) {
    issues.push({ severity: 'warn', zh: 'MMOItems 产物格式应为 TYPE:ID（如 SWORD:FIRE_BLADE）', en: 'MMOItems output should use TYPE:ID (e.g. SWORD:FIRE_BLADE)' })
  }

  for (let i = 0; i < recipe.materials.length; i++) {
    const m = recipe.materials[i]
    if (!m.id.trim()) {
      issues.push({ severity: 'error', zh: `第 ${i + 1} 个材料 ID 为空`, en: `Material #${i + 1} has an empty ID` })
    } else if (m.provider === 'mmo:' && !m.id.includes(':')) {
      issues.push({ severity: 'warn', zh: `第 ${i + 1} 个 MMOItems 材料应为 TYPE:ID`, en: `Material #${i + 1} (MMOItems) should use TYPE:ID` })
    }
  }

  const outSlot = Math.floor(Number(gui.outputSlot))
  const forgeSlot = Math.floor(Number(gui.forgeBtn.slot))
  const backSlot = Math.floor(Number(gui.backBtn.slot))
  const matSlots = parseSlots(gui.materialsSlots, size)
  const matSet = new Set(matSlots)

  if (outSlot < 0 || outSlot >= size) {
    issues.push({ severity: 'error', zh: `产物槽位 ${outSlot} 超出 0-${size - 1}`, en: `Output slot ${outSlot} is outside 0-${size - 1}` })
  }
  if (forgeSlot >= size) {
    issues.push({ severity: 'warn', zh: `锻造按钮槽位 ${forgeSlot} 超出 0-${size - 1}`, en: `Forge button slot ${forgeSlot} is outside 0-${size - 1}` })
  }
  if (backSlot >= size) {
    issues.push({ severity: 'warn', zh: `返回按钮槽位 ${backSlot} 超出 0-${size - 1}`, en: `Back button slot ${backSlot} is outside 0-${size - 1}` })
  }
  if (recipe.materials.length > matSlots.length) {
    issues.push({
      severity: 'warn',
      zh: `配方有 ${recipe.materials.length} 种材料，但 GUI 仅配置了 ${matSlots.length} 个材料槽位`,
      en: `Recipe has ${recipe.materials.length} materials, but GUI only provides ${matSlots.length} material slots`,
    })
  }
  if (outSlot >= 0 && matSet.has(outSlot)) {
    issues.push({ severity: 'warn', zh: `产物槽位 (${outSlot}) 与材料槽位重叠`, en: `Output slot (${outSlot}) overlaps materials.slots` })
  }
  if (outSlot >= 0 && outSlot === forgeSlot) {
    issues.push({ severity: 'warn', zh: `产物槽位与锻造按钮重叠 (${outSlot})`, en: `Output slot overlaps forge button (${outSlot})` })
  }
  if (outSlot >= 0 && outSlot === backSlot) {
    issues.push({ severity: 'warn', zh: `产物槽位与返回按钮重叠 (${outSlot})`, en: `Output slot overlaps back button (${outSlot})` })
  }
  if (forgeSlot >= 0 && matSet.has(forgeSlot)) {
    issues.push({ severity: 'warn', zh: `锻造按钮 (${forgeSlot}) 与材料槽位重叠`, en: `Forge button (${forgeSlot}) overlaps materials.slots` })
  }
  if (backSlot >= 0 && matSet.has(backSlot)) {
    issues.push({ severity: 'warn', zh: `返回按钮 (${backSlot}) 与材料槽位重叠`, en: `Back button (${backSlot}) overlaps materials.slots` })
  }
  if (forgeSlot >= 0 && forgeSlot === backSlot) {
    issues.push({ severity: 'warn', zh: `锻造按钮与返回按钮重叠 (${forgeSlot})`, en: `Forge button overlaps back button (${forgeSlot})` })
  }
  return issues
}

function unquoteYaml(raw: string): string {
  const s = raw.trim()
  if (s.length >= 2 && s.startsWith('"') && s.endsWith('"')) {
    return s.slice(1, -1).replace(/\\n/g, '\n').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
  }
  if (s.length >= 2 && s.startsWith("'") && s.endsWith("'")) {
    return s.slice(1, -1).replace(/''/g, "'")
  }
  return s
}

function splitProvider(raw: string): { provider: string; id: string } {
  const val = raw.trim()
  const aliases: Array<[string, string]> = [
    ['mm:', 'mm:'], ['mm-', 'mm:'],
    ['ni:', 'ni:'], ['ni-', 'ni:'],
    ['ia:', 'ia:'], ['itemsadder:', 'ia:'],
    ['ox:', 'ox:'], ['oraxen:', 'ox:'],
    ['nx:', 'nx:'], ['nexo:', 'nx:'],
    ['mmo:', 'mmo:'], ['mmoitems:', 'mmo:'],
    ['ce:', 'ce:'], ['craftengine:', 'ce:'],
    ['sxi:', 'sxi:'], ['sxitem:', 'sxi:'],
    ['minecraft:', 'minecraft:'], ['mc:', 'minecraft:'],
  ]
  for (const [prefix, canonical] of aliases) {
    if (val.startsWith(prefix)) {
      return { provider: canonical, id: val.slice(prefix.length).trim() }
    }
  }
  return { provider: 'minecraft:', id: val }
}

/** Lightweight parser tailored to ShitForge recipe YAML files. */
export function parseRecipeYaml(text: string): RecipeDraft {
  const draft = createDefaultRecipe()
  draft.materials = []
  draft.currencies = []
  draft.displayName = ''
  draft.displayLore = ''
  draft.money = 0
  draft.points = 0
  const displayLoreLines: string[] = []

  let section = ''
  let subSection = ''
  let currentMat: RecipeMaterialDraft | null = null

  for (const rawLine of String(text || '').replace(/\r/g, '').split('\n')) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue
    const indent = rawLine.length - rawLine.trimStart().length
    const trimmed = rawLine.trim()

    if (indent === 0) {
      subSection = ''
      const sep = trimmed.indexOf(':')
      if (sep < 0) continue
      const key = trimmed.slice(0, sep).trim()
      const val = unquoteYaml(trimmed.slice(sep + 1))
      section = key
      if (key === 'id' && val) draft.id = val
      else if (key === 'enabled') draft.enabled = val !== 'false'
      else if (key === 'page') draft.page = Math.max(1, parseInt(val, 10) || 1)
      else if (key === 'priority' || key === 'sort') draft.priority = parseInt(val, 10) || 0
      else if (key === 'permission') draft.permission = val
      else if (key === 'gui-file' && val) {
        draft.guiFile = val
        draft.guiFileTouched = true
      }
      continue
    }

    if (section === 'display') {
      if (trimmed.startsWith('- ') && subSection === 'append-lore') {
        displayLoreLines.push(unquoteYaml(trimmed.slice(2)))
      } else {
        const sep = trimmed.indexOf(':')
        if (sep < 0) continue
        const k = trimmed.slice(0, sep).trim()
        const v = unquoteYaml(trimmed.slice(sep + 1))
        if (k === 'item') {
          const p = splitProvider(v)
          draft.displayProvider = p.provider
          draft.displayId = p.id
        } else if (k === 'name') draft.displayName = v
        else if (k === 'append-lore') subSection = 'append-lore'
      }
    } else if (section === 'cost') {
      if (indent >= 4 && subSection === 'currencies') {
        const sep = trimmed.indexOf(':')
        if (sep > 0) {
          draft.currencies.push({
            key: unquoteYaml(trimmed.slice(0, sep)),
            amount: Number(unquoteYaml(trimmed.slice(sep + 1))) || 0,
          })
        }
      } else {
        const sep = trimmed.indexOf(':')
        if (sep < 0) continue
        const k = trimmed.slice(0, sep).trim()
        const v = unquoteYaml(trimmed.slice(sep + 1))
        if (k === 'money') draft.money = Number(v) || 0
        else if (k === 'points') draft.points = Number(v) || 0
        else if (k === 'currencies') subSection = 'currencies'
      }
    } else if (section === 'materials') {
      if (trimmed.startsWith('- ')) {
        currentMat = { provider: 'minecraft:', id: '', amount: 1, displayName: '' }
        draft.materials.push(currentMat)
        const rest = trimmed.slice(2).trim()
        const sep = rest.indexOf(':')
        if (sep > 0 && rest.slice(0, sep).trim() === 'item') {
          const p = splitProvider(unquoteYaml(rest.slice(sep + 1)))
          currentMat.provider = p.provider
          currentMat.id = p.id
        }
      } else if (currentMat) {
        const sep = trimmed.indexOf(':')
        if (sep < 0) continue
        const k = trimmed.slice(0, sep).trim()
        const v = unquoteYaml(trimmed.slice(sep + 1))
        if (k === 'item') {
          const p = splitProvider(v)
          currentMat.provider = p.provider
          currentMat.id = p.id
        } else if (k === 'amount') currentMat.amount = Math.max(1, parseInt(v, 10) || 1)
        else if (k === 'display-name') currentMat.displayName = v
      }
    } else if (section === 'output') {
      const sep = trimmed.indexOf(':')
      if (sep < 0) continue
      const k = trimmed.slice(0, sep).trim()
      const v = unquoteYaml(trimmed.slice(sep + 1))
      if (k === 'item') {
        const p = splitProvider(v)
        draft.outProvider = p.provider
        draft.outId = p.id
      } else if (k === 'amount') draft.outAmount = Math.max(1, parseInt(v, 10) || 1)
    } else if (section === 'sound') {
      const sep = trimmed.indexOf(':')
      if (sep < 0) continue
      const k = trimmed.slice(0, sep).trim()
      const v = unquoteYaml(trimmed.slice(sep + 1))
      if (k === 'success') draft.successSound = v
      else if (k === 'fail') draft.failSound = v
    }
  }
  draft.displayLore = displayLoreLines.join('\n')
  if (!draft.guiFileTouched) draft.guiFile = `${cleanId(draft.id)}.yml`
  return draft
}

/** Lightweight parser tailored to ShitForge recipe-gui YAML files. */
export function parseRecipeGuiYaml(text: string, fallbackFile = 'example_sword.yml'): RecipeGuiDraft {
  const draft = createDefaultRecipeGui()
  draft.file = fallbackFile
  draft.outputLore = ''
  draft.materialsLore = ''
  draft.forgeBtn.appendLore = ''
  draft.backBtn.appendLore = ''
  draft.filler.enabled = false

  const outputLore: string[] = []
  const matLore: string[] = []
  const forgeLore: string[] = []
  const backLore: string[] = []
  let section = ''
  let subSection = ''
  let customKey = ''

  for (const rawLine of String(text || '').replace(/\r/g, '').split('\n')) {
    if (!rawLine.trim() || rawLine.trim().startsWith('#')) continue
    const indent = rawLine.length - rawLine.trimStart().length
    const trimmed = rawLine.trim()

    if (indent === 0) {
      subSection = ''
      customKey = ''
      const sep = trimmed.indexOf(':')
      if (sep < 0) continue
      const k = trimmed.slice(0, sep).trim()
      const v = unquoteYaml(trimmed.slice(sep + 1))
      section = k
      if (k === 'rows') draft.rows = clampRows(parseInt(v, 10) || 5)
      else if (k === 'title') draft.title = v
      continue
    }

    if (trimmed.startsWith('- ') && subSection === 'append-lore') {
      const line = unquoteYaml(trimmed.slice(2))
      if (section === 'output') outputLore.push(line)
      else if (section === 'materials') matLore.push(line)
      else if (section === 'forge-button') forgeLore.push(line)
      else if (section === 'back-button') backLore.push(line)
      continue
    }

    if (section === 'custom-items') {
      if (indent === 2 && trimmed.endsWith(':')) {
        customKey = trimmed.slice(0, -1).trim()
        if (customKey) draft.filler.enabled = true
        continue
      }
      if (indent >= 4 && customKey) {
        const sep = trimmed.indexOf(':')
        if (sep < 0) continue
        const k = trimmed.slice(0, sep).trim()
        const v = unquoteYaml(trimmed.slice(sep + 1))
        if (k === 'item') {
          const p = splitProvider(v)
          draft.filler.provider = p.provider
          draft.filler.id = p.id
        } else if (k === 'data' || k === 'durability') draft.filler.data = v
        else if (k === 'custom-model-data') draft.filler.cmd = v
        else if (k === 'name') draft.filler.name = v
      }
      continue
    }

    const sep = trimmed.indexOf(':')
    if (sep < 0) continue
    const k = trimmed.slice(0, sep).trim()
    const v = unquoteYaml(trimmed.slice(sep + 1))
    if (k === 'append-lore') {
      subSection = 'append-lore'
      continue
    }
    subSection = ''

    if (section === 'output' && k === 'slot') draft.outputSlot = parseInt(v, 10) || 0
    else if (section === 'materials') {
      if (k === 'slots') draft.materialsSlots = v
      else if (k === 'enough') draft.materialsEnough = v
      else if (k === 'missing') draft.materialsMissing = v
    } else if (section === 'forge-button' || section === 'back-button') {
      const btn = section === 'forge-button' ? draft.forgeBtn : draft.backBtn
      if (k === 'slot') btn.slot = parseInt(v, 10) || 0
      else if (k === 'item') {
        const p = splitProvider(v)
        btn.provider = p.provider
        btn.id = p.id
      } else if (k === 'data' || k === 'durability') btn.data = v
      else if (k === 'custom-model-data') btn.cmd = v
      else if (k === 'name') btn.name = v
    }
  }

  draft.outputLore = outputLore.join('\n')
  draft.materialsLore = matLore.join('\n')
  draft.forgeBtn.appendLore = forgeLore.join('\n')
  draft.backBtn.appendLore = backLore.join('\n')
  return draft
}

const MC_COLORS: Record<string, string> = {
  '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
  '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
  '8': '#555555', '9': '#5555FF', a: '#55FF55', b: '#55FFFF',
  c: '#FF5555', d: '#FF55FF', e: '#FFFF55', f: '#FFFFFF',
}

/** Parses '&' color/style codes and '&#RRGGBB' hex codes into safe structured spans. */
export function tokenizeMinecraftText(input: string): ColoredSegment[] {
  const s = String(input || '')
  const segments: ColoredSegment[] = []
  let color = '#FFFFFF'
  let bold = false
  let italic = false
  let underline = false
  let strike = false
  let buf = ''

  const flush = () => {
    if (buf) {
      segments.push({ text: buf, color, bold, italic, underline, strike })
      buf = ''
    }
  }

  for (let i = 0; i < s.length; i++) {
    if ((s[i] === '&' || s[i] === '\u00a7') && i + 1 < s.length) {
      const next = s[i + 1]
      if (next === '#' && i + 7 < s.length && /^[0-9a-fA-F]{6}$/.test(s.slice(i + 2, i + 8))) {
        flush()
        color = '#' + s.slice(i + 2, i + 8)
        bold = italic = underline = strike = false
        i += 7
        continue
      }
      const low = next.toLowerCase()
      if (MC_COLORS[low]) {
        flush()
        color = MC_COLORS[low]
        bold = italic = underline = strike = false
        i++
        continue
      }
      if (low === 'l') { flush(); bold = true; i++; continue }
      if (low === 'o') { flush(); italic = true; i++; continue }
      if (low === 'n') { flush(); underline = true; i++; continue }
      if (low === 'm') { flush(); strike = true; i++; continue }
      if (low === 'r') { flush(); color = '#FFFFFF'; bold = italic = underline = strike = false; i++; continue }
    }
    buf += s[i]
  }
  flush()
  return segments
}

// Precomputed CRC32 table for store-only UTF-8 ZIP export.
const CRC_TABLE = (() => {
  const table = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1)
    table[i] = c >>> 0
  }
  return table
})()

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

export function createZipBlob(files: Array<{ path: string; content: string }>): Blob {
  const enc = new TextEncoder()
  const chunks: Uint8Array[] = []
  const central: Uint8Array[] = []
  let offset = 0

  for (const file of files) {
    const nameBytes = enc.encode(file.path.replace(/^\/+/, ''))
    const data = enc.encode(file.content)
    const crc = crc32(data)

    const local = new Uint8Array(30 + nameBytes.length)
    const lv = new DataView(local.buffer)
    lv.setUint32(0, 0x04034b50, true)
    lv.setUint16(4, 20, true)
    lv.setUint16(6, 0x0800, true) // UTF-8 filename flag
    lv.setUint16(8, 0, true) // STORE
    lv.setUint32(14, crc, true)
    lv.setUint32(18, data.length, true)
    lv.setUint32(22, data.length, true)
    lv.setUint16(26, nameBytes.length, true)
    local.set(nameBytes, 30)

    const cd = new Uint8Array(46 + nameBytes.length)
    const cv = new DataView(cd.buffer)
    cv.setUint32(0, 0x02014b50, true)
    cv.setUint16(4, 20, true)
    cv.setUint16(6, 20, true)
    cv.setUint16(8, 0x0800, true)
    cv.setUint16(10, 0, true)
    cv.setUint32(16, crc, true)
    cv.setUint32(20, data.length, true)
    cv.setUint32(24, data.length, true)
    cv.setUint16(28, nameBytes.length, true)
    cv.setUint32(42, offset, true)
    cd.set(nameBytes, 46)

    chunks.push(local, data)
    central.push(cd)
    offset += local.length + data.length
  }

  let cdSize = 0
  for (const c of central) cdSize += c.length

  const eocd = new Uint8Array(22)
  const ev = new DataView(eocd.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(8, files.length, true)
  ev.setUint16(10, files.length, true)
  ev.setUint32(12, cdSize, true)
  ev.setUint32(16, offset, true)

  const totalLen = offset + cdSize + eocd.length
  const out = new Uint8Array(totalLen)
  let pos = 0
  for (const c of chunks) { out.set(c, pos); pos += c.length }
  for (const c of central) { out.set(c, pos); pos += c.length }
  out.set(eocd, pos)
  return new Blob([out], { type: 'application/zip' })
}
