<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from 'vue'
import {
  ITEM_PROVIDERS,
  buildMainGuiYaml,
  buildRecipeGuiYaml,
  buildRecipeYaml,
  clampRows,
  cleanId,
  compressSlots,
  computeEmptySlots,
  createDefaultMainGui,
  createDefaultRecipe,
  createDefaultRecipeGui,
  createZipBlob,
  ensureYml,
  parseRecipeGuiYaml,
  parseRecipeYaml,
  parseSlots,
  splitLines,
  tokenizeMinecraftText,
  validateDraft,
  type MainGuiDraft,
  type RecipeDraft,
  type RecipeGuiDraft,
  type WorkspaceEntry,
} from '../utils/shitforge'

const props = defineProps<{ lang?: 'zh' | 'en' }>()
const isEn = computed(() => props.lang === 'en')
const t = (zh: string, en: string) => (isEn.value ? en : zh)

const STORAGE_KEY = 'shitforge-web-workspace-v1'
type TabKey = 'recipe' | 'gui' | 'main' | 'workspace'
const activeTab = ref<TabKey>('recipe')
const slotMode = ref<'material' | 'output' | 'forge' | 'back'>('material')
const mainSlotMode = ref<'recipe' | 'prev' | 'next' | 'info'>('recipe')
const copyHint = ref('')
const statusText = ref('')
const statusKind = ref<'' | 'good' | 'bad'>('')
const activeWorkspaceKey = ref('')

const recipe = reactive<RecipeDraft>(createDefaultRecipe())
const gui = reactive<RecipeGuiDraft>(createDefaultRecipeGui())
const mainGui = reactive<MainGuiDraft>(createDefaultMainGui())
const workspace = ref<WorkspaceEntry[]>([])
const importInput = ref<HTMLInputElement | null>(null)
const importTarget = ref<'recipe' | 'gui'>('recipe')

function flashStatus(msg: string, kind: '' | 'good' | 'bad' = '') {
  statusText.value = msg
  statusKind.value = kind
}

function assignRecipe(next: RecipeDraft) {
  Object.assign(recipe, next)
}

function assignGui(next: RecipeGuiDraft) {
  Object.assign(gui, next)
}

function saveWorkspaceToStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ entries: workspace.value, mainGui })
    )
  } catch {
    // Ignore quota or disabled storage errors.
  }
}

onMounted(() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed.entries)) {
      workspace.value = parsed.entries
    }
    if (parsed.mainGui && typeof parsed.mainGui === 'object') {
      Object.assign(mainGui, createDefaultMainGui(), parsed.mainGui)
    }
  } catch {
    // Ignore malformed local data.
  }
})

watch(
  () => recipe.id,
  (val) => {
    const file = `${cleanId(val)}.yml`
    if (!recipe.guiFileTouched) recipe.guiFile = file
    if (!gui.fileTouched) gui.file = file
  }
)

watch(mainGui, () => saveWorkspaceToStorage(), { deep: true })

const recipeYaml = computed(() => buildRecipeYaml(recipe))
const guiYaml = computed(() => buildRecipeGuiYaml(gui))
const mainGuiYaml = computed(() => buildMainGuiYaml(mainGui))
const issues = computed(() => validateDraft(recipe, gui))
const errorCount = computed(() => issues.value.filter(i => i.severity === 'error').length)
const warnCount = computed(() => issues.value.filter(i => i.severity === 'warn').length)

const guiSize = computed(() => clampRows(gui.rows) * 9)
const guiMaterialSet = computed(() => new Set(parseSlots(gui.materialsSlots, guiSize.value)))
const guiCells = computed(() => {
  const matSet = guiMaterialSet.value
  const out: Array<{ index: number; classes: Record<string, boolean>; badge: string }> = []
  for (let i = 0; i < guiSize.value; i++) {
    const isMat = matSet.has(i)
    const isOut = i === Number(gui.outputSlot)
    const isForge = i === Number(gui.forgeBtn.slot)
    const isBack = i === Number(gui.backBtn.slot)
    const badges: string[] = []
    if (isOut) badges.push('O')
    if (isForge) badges.push('F')
    if (isBack) badges.push('B')
    if (isMat) badges.push('M')
    out.push({
      index: i,
      badge: badges.join('/'),
      classes: {
        'is-material': isMat,
        'is-output': isOut,
        'is-forge': isForge,
        'is-back': isBack,
        'is-filler': gui.filler.enabled && !isMat && !isOut && !isForge && !isBack,
        'is-overlap': badges.length > 1,
      },
    })
  }
  return out
})

const mainSize = computed(() => clampRows(mainGui.rows) * 9)
const mainRecipeSet = computed(() => new Set(parseSlots(mainGui.recipeSlots, mainSize.value)))
const mainCells = computed(() => {
  const rSet = mainRecipeSet.value
  const cells: Array<{ index: number; classes: Record<string, boolean>; badge: string }> = []
  for (let i = 0; i < mainSize.value; i++) {
    const isRecipe = rSet.has(i)
    const isPrev = i === Number(mainGui.prevSlot)
    const isNext = i === Number(mainGui.nextSlot)
    const isInfo = i === Number(mainGui.infoSlot)
    const badges: string[] = []
    if (isRecipe) badges.push('R')
    if (isPrev) badges.push('<')
    if (isNext) badges.push('>')
    if (isInfo) badges.push('i')
    cells.push({
      index: i,
      badge: badges.join(''),
      classes: {
        'is-material': isRecipe,
        'is-forge': isPrev || isNext,
        'is-output': isInfo,
        'is-filler': !isRecipe && !isPrev && !isNext && !isInfo,
      },
    })
  }
  return cells
})

const previewTitle = computed(() => tokenizeMinecraftText(gui.title.replace('{recipe_name}', recipe.displayName || recipe.id)))
const previewMainTitle = computed(() => tokenizeMinecraftText(mainGui.title))
const previewName = computed(() => tokenizeMinecraftText(recipe.displayName || recipe.outId || recipe.id))
const previewLoreLines = computed(() => {
  const raw = recipe.displayLore.trim() ? splitLines(recipe.displayLore) : []
  const outputLore = gui.outputLore.trim() ? splitLines(gui.outputLore) : []
  const all = [...raw, ...outputLore]
  return all.map(line =>
    tokenizeMinecraftText(
      line
        .replace('{money}', String(recipe.money || 0))
        .replace('{balance}', '1000')
        .replace('{recipe}', recipe.id)
    )
  )
})

function onGuiSlotClick(index: number) {
  if (slotMode.value === 'material') {
    const set = new Set(parseSlots(gui.materialsSlots, guiSize.value))
    if (set.has(index)) set.delete(index)
    else set.add(index)
    gui.materialsSlots = compressSlots(set)
  } else if (slotMode.value === 'output') {
    gui.outputSlot = index
  } else if (slotMode.value === 'forge') {
    gui.forgeBtn.slot = index
  } else {
    gui.backBtn.slot = index
  }
}

function onMainSlotClick(index: number) {
  if (mainSlotMode.value === 'recipe') {
    const set = new Set(parseSlots(mainGui.recipeSlots, mainSize.value))
    if (set.has(index)) set.delete(index)
    else set.add(index)
    mainGui.recipeSlots = compressSlots(set)
  } else if (mainSlotMode.value === 'prev') {
    mainGui.prevSlot = index
  } else if (mainSlotMode.value === 'next') {
    mainGui.nextSlot = index
  } else {
    mainGui.infoSlot = index
  }
}

function addMaterial() {
  recipe.materials.push({ provider: 'ni:', id: '', amount: 1, displayName: '' })
}

function removeMaterial(idx: number) {
  recipe.materials.splice(idx, 1)
}

function moveMaterial(idx: number, delta: number) {
  const next = idx + delta
  if (next < 0 || next >= recipe.materials.length) return
  const [item] = recipe.materials.splice(idx, 1)
  recipe.materials.splice(next, 0, item)
}

function addCurrency() {
  recipe.currencies.push({ key: 'coinsengine:gems', amount: 10 })
}

function removeCurrency(idx: number) {
  recipe.currencies.splice(idx, 1)
}

function fillEmptySummary(): string {
  const count = computeEmptySlots(gui).length
  return t(`将自动填充剩余 ${count} 个空槽`, `Will auto-fill ${count} remaining empty slot(s)`)
}

function clone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj))
}

function saveToWorkspace() {
  const id = cleanId(recipe.id)
  const key = id
  const entry: WorkspaceEntry = {
    key,
    recipe: clone({ ...recipe, id }),
    gui: clone({ ...gui, file: ensureYml(gui.file, id) }),
  }
  const idx = workspace.value.findIndex(e => e.key === key)
  if (idx >= 0) workspace.value.splice(idx, 1, entry)
  else workspace.value.push(entry)
  activeWorkspaceKey.value = key
  saveWorkspaceToStorage()
  flashStatus(t(`已保存到浏览器工作区：${id}`, `Saved to browser workspace: ${id}`), 'good')
}

function loadFromWorkspace(entry: WorkspaceEntry) {
  assignRecipe(clone(entry.recipe))
  assignGui(clone(entry.gui))
  activeWorkspaceKey.value = entry.key
  activeTab.value = 'recipe'
  flashStatus(t(`已载入：${entry.key}`, `Loaded: ${entry.key}`), 'good')
}

function duplicateWorkspaceEntry(entry: WorkspaceEntry) {
  const newId = `${entry.key}_copy`
  const copy: WorkspaceEntry = {
    key: newId,
    recipe: { ...clone(entry.recipe), id: newId, guiFile: `${newId}.yml`, guiFileTouched: false },
    gui: { ...clone(entry.gui), file: `${newId}.yml`, fileTouched: false },
  }
  workspace.value.push(copy)
  saveWorkspaceToStorage()
  flashStatus(t(`已复制：${newId}`, `Duplicated: ${newId}`), 'good')
}

function deleteWorkspaceEntry(key: string) {
  workspace.value = workspace.value.filter(e => e.key !== key)
  if (activeWorkspaceKey.value === key) activeWorkspaceKey.value = ''
  saveWorkspaceToStorage()
}

function resetNewRecipe() {
  const fresh = createDefaultRecipe()
  fresh.id = `recipe_${workspace.value.length + 1}`
  fresh.guiFile = `${fresh.id}.yml`
  const freshGui = createDefaultRecipeGui()
  freshGui.file = `${fresh.id}.yml`
  assignRecipe(fresh)
  assignGui(freshGui)
  activeWorkspaceKey.value = ''
  activeTab.value = 'recipe'
}

async function copyYaml(text: string, label: string) {
  try {
    await navigator.clipboard.writeText(text)
    copyHint.value = label
    flashStatus(t('已复制到剪贴板。', 'Copied YAML to clipboard.'), 'good')
    setTimeout(() => { if (copyHint.value === label) copyHint.value = '' }, 1200)
  } catch {
    flashStatus(t('剪贴板不可用，请手动全选复制。', 'Clipboard unavailable. Please select and copy manually.'), 'bad')
  }
}

function downloadFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/yaml;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function exportZip() {
  const files: Array<{ path: string; content: string }> = [
    { path: 'gui/main.yml', content: mainGuiYaml.value },
  ]
  const list = workspace.value.length
    ? workspace.value
    : [{ key: cleanId(recipe.id), recipe, gui }]

  for (const entry of list) {
    const id = cleanId(entry.recipe.id)
    files.push({ path: `recipes/${id}.yml`, content: buildRecipeYaml(entry.recipe) })
    files.push({ path: `recipe-guis/${ensureYml(entry.gui.file, id)}`, content: buildRecipeGuiYaml(entry.gui) })
  }

  const blob = createZipBlob(files)
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'shitforge-config.zip'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1500)
  flashStatus(
    t(`已打包导出 ${files.length} 个文件为 shitforge-config.zip`, `Exported ${files.length} files to shitforge-config.zip`),
    'good'
  )
}

function triggerImport(target: 'recipe' | 'gui') {
  importTarget.value = target
  importInput.value?.click()
}

async function handleImportFile(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  try {
    const text = await file.text()
    if (importTarget.value === 'recipe') {
      assignRecipe(parseRecipeYaml(text))
      flashStatus(t(`已导入配方：${file.name}`, `Imported recipe: ${file.name}`), 'good')
    } else {
      assignGui(parseRecipeGuiYaml(text, file.name))
      flashStatus(t(`已导入 GUI：${file.name}`, `Imported GUI: ${file.name}`), 'good')
    }
  } catch (e) {
    flashStatus(t(`导入失败：${String(e)}`, `Import failed: ${String(e)}`), 'bad')
  }
}
</script>

<template>
  <div class="sf-editor">
    <div class="sf-hero">
      <div>
        <h1>{{ t('ShitForge 在线配置编辑器', 'ShitForge Online Config Editor') }}</h1>
        <p class="sf-sub">
          {{ t(
            '纯前端运行，不上传服务器配置 · 支持 1.7.10-26.3 / Folia / 多 RPG 物品库 · 一键打包 ZIP',
            '100% client-side, nothing leaves your browser · 1.7.10-26.3 / Folia / RPG item hooks · One-click ZIP export'
          ) }}
        </p>
      </div>
      <div class="sf-hero-actions">
        <button class="sf-btn" @click="saveToWorkspace">
          {{ t('保存到工作区', 'Save to workspace') }}
        </button>
        <button class="sf-btn sf-btn-primary" @click="exportZip">
          {{ t('导出 ZIP 配置包', 'Export ZIP bundle') }}
        </button>
      </div>
    </div>

    <div class="sf-tabs">
      <button :class="['sf-tab', { active: activeTab === 'recipe' }]" @click="activeTab = 'recipe'">
        {{ t('1. 配方编辑', '1. Recipe') }}
      </button>
      <button :class="['sf-tab', { active: activeTab === 'gui' }]" @click="activeTab = 'gui'">
        {{ t('2. 单配方 GUI', '2. Recipe GUI') }}
      </button>
      <button :class="['sf-tab', { active: activeTab === 'main' }]" @click="activeTab = 'main'">
        {{ t('3. 主界面 main.yml', '3. Main GUI') }}
      </button>
      <button :class="['sf-tab', { active: activeTab === 'workspace' }]" @click="activeTab = 'workspace'">
        {{ t(`工作区 (${workspace.length})`, `Workspace (${workspace.length})`) }}
      </button>
    </div>

    <div v-if="issues.length" class="sf-issues">
      <div class="sf-issues-head">
        <strong>{{ t(`校验提示：${errorCount} 错误 · ${warnCount} 警告`, `Checks: ${errorCount} error(s) · ${warnCount} warning(s)`) }}</strong>
      </div>
      <ul>
        <li v-for="(issue, idx) in issues" :key="idx" :class="issue.severity">
          <span class="sf-tag">{{ issue.severity === 'error' ? 'ERROR' : 'WARN' }}</span>
          {{ isEn ? issue.en : issue.zh }}
        </li>
      </ul>
    </div>

    <div v-if="statusText" :class="['sf-status', statusKind]">{{ statusText }}</div>
    <input ref="importInput" type="file" accept=".yml,.yaml,text/yaml" class="sf-hidden" @change="handleImportFile" />

    <!-- Tab 1: Recipe -->
    <div v-show="activeTab === 'recipe'" class="sf-grid">
      <div class="sf-card">
        <div class="sf-card-head">
          <h2>{{ t('配方参数', 'Recipe settings') }}</h2>
          <button class="sf-btn sf-btn-sm" @click="triggerImport('recipe')">
            {{ t('导入 .yml', 'Import .yml') }}
          </button>
        </div>

        <div class="sf-row3">
          <label class="sf-field">
            <span>{{ t('配方 ID', 'Recipe ID') }}</span>
            <input v-model="recipe.id" />
          </label>
          <label class="sf-field">
            <span>{{ t('分页 page', 'Page') }}</span>
            <input v-model.number="recipe.page" type="number" min="1" />
          </label>
          <label class="sf-field">
            <span>{{ t('页内优先级 priority', 'Priority') }}</span>
            <input v-model.number="recipe.priority" type="number" />
          </label>
        </div>

        <div class="sf-row3">
          <label class="sf-field">
            <span>{{ t('启用', 'Enabled') }}</span>
            <select v-model="recipe.enabled">
              <option :value="true">true</option>
              <option :value="false">false</option>
            </select>
          </label>
          <label class="sf-field">
            <span>{{ t('权限（可空）', 'Permission (optional)') }}</span>
            <input v-model="recipe.permission" placeholder="shitforge.recipe.xxx" />
          </label>
          <label class="sf-field">
            <span>{{ t('GUI 文件', 'GUI file') }}</span>
            <input v-model="recipe.guiFile" @input="recipe.guiFileTouched = true" />
          </label>
        </div>

        <div class="sf-section">
          <h3>{{ t('展示与音效（可选）', 'Display & sounds (optional)') }}</h3>
          <div class="sf-row">
            <label class="sf-field">
              <span>{{ t('自定义图标来源（留空用产物）', 'Icon provider (blank = output)') }}</span>
              <select v-model="recipe.displayProvider">
                <option value="">{{ t('跟随产物', 'Use output') }}</option>
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('自定义图标 ID', 'Icon ID') }}</span>
              <input v-model="recipe.displayId" :disabled="!recipe.displayProvider" />
            </label>
          </div>
          <label class="sf-field">
            <span>{{ t('第一层显示名（留空保留原名）', 'Display name (blank = original)') }}</span>
            <input v-model="recipe.displayName" placeholder="&d精炼铁剑" />
          </label>
          <label class="sf-field">
            <span>{{ t('第一层额外 Lore（每行一条）', 'Display append-lore (one line each)') }}</span>
            <textarea v-model="recipe.displayLore" rows="3" />
          </label>
          <div class="sf-row">
            <label class="sf-field">
              <span>{{ t('成功音效（SOUND:vol:pitch）', 'Success sound (SOUND:vol:pitch)') }}</span>
              <input v-model="recipe.successSound" placeholder="ENTITY_PLAYER_LEVELUP:1:1" />
            </label>
            <label class="sf-field">
              <span>{{ t('失败音效', 'Fail sound') }}</span>
              <input v-model="recipe.failSound" placeholder="BLOCK_ANVIL_LAND:0.8:0.8" />
            </label>
          </div>
        </div>

        <div class="sf-section">
          <div class="sf-card-head">
            <h3>{{ t('货币消耗', 'Currency costs') }}</h3>
            <button class="sf-btn sf-btn-sm" @click="addCurrency">{{ t('+ 其他货币', '+ Currency') }}</button>
          </div>
          <div class="sf-row">
            <label class="sf-field">
              <span>Vault {{ t('金币 (cost.money)', 'money (cost.money)') }}</span>
              <input v-model.number="recipe.money" type="number" min="0" step="0.01" />
            </label>
            <label class="sf-field">
              <span>PlayerPoints {{ t('点券 (cost.points)', 'points (cost.points)') }}</span>
              <input v-model.number="recipe.points" type="number" min="0" step="1" />
            </label>
          </div>
          <div v-for="(c, idx) in recipe.currencies" :key="idx" class="sf-inline-row">
            <input v-model="c.key" placeholder="coinsengine:gems" />
            <input v-model.number="c.amount" type="number" min="0" step="0.01" />
            <button class="sf-btn sf-btn-bad sf-btn-sm" @click="removeCurrency(idx)">×</button>
          </div>
        </div>

        <div class="sf-section">
          <h3>{{ t('产物', 'Output') }}</h3>
          <div class="sf-row3">
            <label class="sf-field">
              <span>{{ t('来源', 'Provider') }}</span>
              <select v-model="recipe.outProvider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('物品 ID', 'Item ID') }}</span>
              <input v-model="recipe.outId" />
            </label>
            <label class="sf-field">
              <span>{{ t('数量', 'Amount') }}</span>
              <input v-model.number="recipe.outAmount" type="number" min="1" />
            </label>
          </div>
        </div>

        <div class="sf-section">
          <div class="sf-card-head">
            <h3>{{ t('材料列表', 'Materials') }}</h3>
            <button class="sf-btn sf-btn-sm" @click="addMaterial">{{ t('+ 添加材料', '+ Material') }}</button>
          </div>
          <div v-for="(m, idx) in recipe.materials" :key="idx" class="sf-mat">
            <div class="sf-mat-top">
              <select v-model="m.provider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
              <input v-model="m.id" :placeholder="t('物品 ID', 'Item ID')" />
              <input v-model.number="m.amount" type="number" min="1" />
              <div class="sf-mat-btns">
                <button class="sf-btn sf-btn-sm" :disabled="idx === 0" @click="moveMaterial(idx, -1)">↑</button>
                <button class="sf-btn sf-btn-sm" :disabled="idx === recipe.materials.length - 1" @click="moveMaterial(idx, 1)">↓</button>
                <button class="sf-btn sf-btn-bad sf-btn-sm" @click="removeMaterial(idx)">×</button>
              </div>
            </div>
            <input v-model="m.displayName" class="sf-mat-name" :placeholder="t('显示名称（可选，不影响物品库匹配）', 'Display name (optional, does not affect matching)')" />
          </div>
        </div>
      </div>

      <div class="sf-card sf-sticky">
        <div class="sf-card-head">
          <h2>recipes/{{ cleanId(recipe.id) }}.yml</h2>
          <div class="sf-btn-group">
            <button class="sf-btn sf-btn-sm sf-btn-primary" @click="copyYaml(recipeYaml, 'recipe')">
              {{ copyHint === 'recipe' ? t('已复制', 'Copied') : t('复制 YAML', 'Copy YAML') }}
            </button>
            <button class="sf-btn sf-btn-sm" @click="downloadFile(`${cleanId(recipe.id)}.yml`, recipeYaml)">
              {{ t('下载 .yml', 'Download .yml') }}
            </button>
          </div>
        </div>
        <textarea class="sf-yaml" :value="recipeYaml" readonly spellcheck="false" />
        <div class="sf-mc-preview">
          <div class="sf-mc-label">{{ t('名称与 Lore 预览', 'Name & Lore preview') }}</div>
          <div class="sf-mc-tooltip">
            <div class="sf-mc-line">
              <span
                v-for="(seg, si) in previewName"
                :key="si"
                :style="{
                  color: seg.color,
                  fontWeight: seg.bold ? '700' : '400',
                  fontStyle: seg.italic ? 'italic' : 'normal',
                  textDecoration: [seg.underline ? 'underline' : '', seg.strike ? 'line-through' : ''].filter(Boolean).join(' ') || 'none',
                }"
              >{{ seg.text }}</span>
            </div>
            <div v-for="(line, li) in previewLoreLines" :key="li" class="sf-mc-line">
              <span
                v-for="(seg, si) in line"
                :key="si"
                :style="{
                  color: seg.color,
                  fontWeight: seg.bold ? '700' : '400',
                  fontStyle: seg.italic ? 'italic' : 'normal',
                  textDecoration: [seg.underline ? 'underline' : '', seg.strike ? 'line-through' : ''].filter(Boolean).join(' ') || 'none',
                }"
              >{{ seg.text }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab 2: Recipe GUI -->
    <div v-show="activeTab === 'gui'" class="sf-grid">
      <div class="sf-card">
        <div class="sf-card-head">
          <h2>{{ t('单配方 GUI 覆写', 'Recipe GUI override') }}</h2>
          <button class="sf-btn sf-btn-sm" @click="triggerImport('gui')">
            {{ t('导入 .yml', 'Import .yml') }}
          </button>
        </div>

        <div class="sf-row3">
          <label class="sf-field">
            <span>{{ t('文件名', 'Filename') }}</span>
            <input v-model="gui.file" @input="gui.fileTouched = true" />
          </label>
          <label class="sf-field">
            <span>{{ t('行数 1-6', 'Rows 1-6') }}</span>
            <input v-model.number="gui.rows" type="number" min="1" max="6" />
          </label>
          <label class="sf-field">
            <span>{{ t('标题', 'Title') }}</span>
            <input v-model="gui.title" />
          </label>
        </div>

        <div class="sf-row3">
          <label class="sf-field">
            <span>{{ t('产物槽位', 'Output slot') }}</span>
            <input v-model.number="gui.outputSlot" type="number" min="0" max="53" />
          </label>
          <label class="sf-field">
            <span>{{ t('锻造按钮槽位', 'Forge slot') }}</span>
            <input v-model.number="gui.forgeBtn.slot" type="number" min="0" max="53" />
          </label>
          <label class="sf-field">
            <span>{{ t('返回按钮槽位', 'Back slot') }}</span>
            <input v-model.number="gui.backBtn.slot" type="number" min="0" max="53" />
          </label>
        </div>

        <div class="sf-row">
          <label class="sf-field">
            <span>{{ t('材料槽位', 'Material slots') }}</span>
            <input v-model="gui.materialsSlots" placeholder="11-15" />
          </label>
          <label class="sf-field">
            <span>{{ t('点击格子修改', 'Click mode') }}</span>
            <select v-model="slotMode">
              <option value="material">{{ t('材料槽位（多选）', 'Material slots (toggle)') }}</option>
              <option value="output">{{ t('产物槽位', 'Output slot') }}</option>
              <option value="forge">{{ t('锻造按钮', 'Forge button') }}</option>
              <option value="back">{{ t('返回按钮', 'Back button') }}</option>
            </select>
          </label>
        </div>

        <div class="sf-chest-title">
          <span
            v-for="(seg, si) in previewTitle"
            :key="si"
            :style="{ color: seg.color, fontWeight: seg.bold ? '700' : '400' }"
          >{{ seg.text }}</span>
        </div>
        <div class="sf-slot-grid">
          <button
            v-for="cell in guiCells"
            :key="cell.index"
            type="button"
            :class="['sf-slot', cell.classes]"
            @click="onGuiSlotClick(cell.index)"
          >
            <span class="sf-slot-num">{{ cell.index }}</span>
            <span v-if="cell.badge" class="sf-slot-badge">{{ cell.badge }}</span>
          </button>
        </div>
        <div class="sf-legend">
          <span><i class="sf-dot is-output" />{{ t('产物 (O)', 'Output (O)') }}</span>
          <span><i class="sf-dot is-material" />{{ t('材料 (M)', 'Material (M)') }}</span>
          <span><i class="sf-dot is-forge" />{{ t('锻造 (F)', 'Forge (F)') }}</span>
          <span><i class="sf-dot is-back" />{{ t('返回 (B)', 'Back (B)') }}</span>
          <span><i class="sf-dot is-filler" />{{ t('填充', 'Filler') }}</span>
        </div>

        <div class="sf-section">
          <h3>{{ t('锻造按钮', 'Forge button') }}</h3>
          <div class="sf-row3">
            <label class="sf-field">
              <span>{{ t('来源', 'Provider') }}</span>
              <select v-model="gui.forgeBtn.provider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('物品 ID', 'Item ID') }}</span>
              <input v-model="gui.forgeBtn.id" />
            </label>
            <label class="sf-field">
              <span>{{ t('按钮名', 'Name') }}</span>
              <input v-model="gui.forgeBtn.name" />
            </label>
          </div>
          <div class="sf-row">
            <label class="sf-field">
              <span>{{ t('data（旧版子 ID，可选）', 'data (legacy, optional)') }}</span>
              <input v-model="gui.forgeBtn.data" placeholder="15" />
            </label>
            <label class="sf-field">
              <span>CustomModelData ({{ t('1.14+，可选', '1.14+, optional') }})</span>
              <input v-model="gui.forgeBtn.cmd" placeholder="1001" />
            </label>
          </div>
          <label class="sf-field">
            <span>{{ t('追加 Lore', 'Append lore') }}</span>
            <textarea v-model="gui.forgeBtn.appendLore" rows="3" />
          </label>
        </div>

        <div class="sf-section">
          <h3>{{ t('返回按钮', 'Back button') }}</h3>
          <div class="sf-row3">
            <label class="sf-field">
              <span>{{ t('来源', 'Provider') }}</span>
              <select v-model="gui.backBtn.provider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('物品 ID', 'Item ID') }}</span>
              <input v-model="gui.backBtn.id" />
            </label>
            <label class="sf-field">
              <span>{{ t('按钮名', 'Name') }}</span>
              <input v-model="gui.backBtn.name" />
            </label>
          </div>
        </div>

        <div class="sf-section">
          <div class="sf-card-head">
            <h3>{{ t('空槽填充', 'Border filler') }}</h3>
            <label class="sf-check">
              <input v-model="gui.filler.enabled" type="checkbox" />
              {{ fillEmptySummary() }}
            </label>
          </div>
          <div v-if="gui.filler.enabled" class="sf-row3">
            <label class="sf-field">
              <span>{{ t('来源', 'Provider') }}</span>
              <select v-model="gui.filler.provider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('物品 ID', 'Item ID') }}</span>
              <input v-model="gui.filler.id" />
            </label>
            <label class="sf-field">
              <span>{{ t('名称', 'Name') }}</span>
              <input v-model="gui.filler.name" />
            </label>
          </div>
        </div>

        <div class="sf-section">
          <h3>{{ t('产物与材料 Lore', 'Output & material lore') }}</h3>
          <label class="sf-field">
            <span>{{ t('产物额外 Lore', 'Output append-lore') }}</span>
            <textarea v-model="gui.outputLore" rows="2" />
          </label>
          <label class="sf-field">
            <span>{{ t('材料额外 Lore', 'Material append-lore') }}</span>
            <textarea v-model="gui.materialsLore" rows="3" />
          </label>
        </div>
      </div>

      <div class="sf-card sf-sticky">
        <div class="sf-card-head">
          <h2>recipe-guis/{{ ensureYml(gui.file, recipe.id) }}</h2>
          <div class="sf-btn-group">
            <button class="sf-btn sf-btn-sm sf-btn-primary" @click="copyYaml(guiYaml, 'gui')">
              {{ copyHint === 'gui' ? t('已复制', 'Copied') : t('复制 YAML', 'Copy YAML') }}
            </button>
            <button class="sf-btn sf-btn-sm" @click="downloadFile(ensureYml(gui.file, recipe.id), guiYaml)">
              {{ t('下载 .yml', 'Download .yml') }}
            </button>
          </div>
        </div>
        <textarea class="sf-yaml" :value="guiYaml" readonly spellcheck="false" />
      </div>
    </div>

    <!-- Tab 3: Main GUI -->
    <div v-show="activeTab === 'main'" class="sf-grid">
      <div class="sf-card">
        <h2>{{ t('第一层主界面 (gui/main.yml)', 'Main GUI (gui/main.yml)') }}</h2>
        <div class="sf-row3">
          <label class="sf-field">
            <span>{{ t('标题', 'Title') }}</span>
            <input v-model="mainGui.title" />
          </label>
          <label class="sf-field">
            <span>{{ t('行数 1-6', 'Rows 1-6') }}</span>
            <input v-model.number="mainGui.rows" type="number" min="1" max="6" />
          </label>
          <label class="sf-field">
            <span>{{ t('点击格子修改', 'Click mode') }}</span>
            <select v-model="mainSlotMode">
              <option value="recipe">{{ t('配方槽位（多选）', 'Recipe slots (toggle)') }}</option>
              <option value="prev">{{ t('上一页槽位', 'Previous page') }}</option>
              <option value="next">{{ t('下一页槽位', 'Next page') }}</option>
              <option value="info">{{ t('说明按钮槽位', 'Info slot') }}</option>
            </select>
          </label>
        </div>
        <label class="sf-field">
          <span>{{ t('配方槽位 recipe-slots', 'recipe-slots') }}</span>
          <input v-model="mainGui.recipeSlots" />
        </label>
        <div class="sf-chest-title">
          <span
            v-for="(seg, si) in previewMainTitle"
            :key="si"
            :style="{ color: seg.color, fontWeight: seg.bold ? '700' : '400' }"
          >{{ seg.text }}</span>
        </div>
        <div class="sf-slot-grid">
          <button
            v-for="cell in mainCells"
            :key="cell.index"
            type="button"
            :class="['sf-slot', cell.classes]"
            @click="onMainSlotClick(cell.index)"
          >
            <span class="sf-slot-num">{{ cell.index }}</span>
            <span v-if="cell.badge" class="sf-slot-badge">{{ cell.badge }}</span>
          </button>
        </div>

        <div class="sf-section">
          <h3>{{ t('背景填充与图标 Lore', 'Filler & recipe-icon lore') }}</h3>
          <div class="sf-row3">
            <label class="sf-field">
              <span>{{ t('填充来源', 'Filler provider') }}</span>
              <select v-model="mainGui.fillerProvider">
                <option v-for="p in ITEM_PROVIDERS" :key="p.value" :value="p.value">{{ p.label }}</option>
              </select>
            </label>
            <label class="sf-field">
              <span>{{ t('填充材质 ID', 'Filler ID') }}</span>
              <input v-model="mainGui.fillerId" />
            </label>
            <label class="sf-field">
              <span>{{ t('填充名称', 'Filler name') }}</span>
              <input v-model="mainGui.fillerName" />
            </label>
          </div>
          <label class="sf-field">
            <span>recipe-icon.append-lore</span>
            <textarea v-model="mainGui.appendLore" rows="6" />
          </label>
          <div class="sf-row">
            <label class="sf-field">
              <span>material-line</span>
              <input v-model="mainGui.materialLine" />
            </label>
            <label class="sf-field">
              <span>currency-line</span>
              <input v-model="mainGui.currencyLine" />
            </label>
          </div>
        </div>
      </div>

      <div class="sf-card sf-sticky">
        <div class="sf-card-head">
          <h2>gui/main.yml</h2>
          <div class="sf-btn-group">
            <button class="sf-btn sf-btn-sm sf-btn-primary" @click="copyYaml(mainGuiYaml, 'main')">
              {{ copyHint === 'main' ? t('已复制', 'Copied') : t('复制 YAML', 'Copy YAML') }}
            </button>
            <button class="sf-btn sf-btn-sm" @click="downloadFile('main.yml', mainGuiYaml)">
              {{ t('下载 main.yml', 'Download main.yml') }}
            </button>
          </div>
        </div>
        <textarea class="sf-yaml" :value="mainGuiYaml" readonly spellcheck="false" />
      </div>
    </div>

    <!-- Tab 4: Workspace -->
    <div v-show="activeTab === 'workspace'" class="sf-card">
      <div class="sf-card-head">
        <div>
          <h2>{{ t('本地工作区（保存在浏览器 localStorage）', 'Local workspace (stored in browser localStorage)') }}</h2>
          <p class="sf-sub">
            {{ t(
              '可同时维护多套配方与单配方 GUI，点击“导出 ZIP 配置包”直接生成 gui/main.yml、recipes/*.yml 和 recipe-guis/*.yml。',
              'Manage multiple recipes and recipe GUIs together, then export gui/main.yml, recipes/*.yml, and recipe-guis/*.yml in one ZIP.'
            ) }}
          </p>
        </div>
        <div class="sf-btn-group">
          <button class="sf-btn sf-btn-sm" @click="resetNewRecipe">{{ t('+ 新建配方', '+ New recipe') }}</button>
          <button class="sf-btn sf-btn-sm sf-btn-primary" @click="saveToWorkspace">{{ t('保存当前配方', 'Save current') }}</button>
          <button class="sf-btn sf-btn-sm" @click="exportZip">{{ t('导出 ZIP', 'Export ZIP') }}</button>
        </div>
      </div>

      <div v-if="!workspace.length" class="sf-empty">
        {{ t('暂无已保存的配方。编辑后点击右上角“保存到工作区”即可加入批量导出。', 'No saved recipes yet. Click "Save to workspace" above to build a bundle.') }}
      </div>

      <div v-else class="sf-ws-list">
        <div v-for="entry in workspace" :key="entry.key" :class="['sf-ws-item', { active: activeWorkspaceKey === entry.key }]">
          <div>
            <strong>{{ entry.recipe.id }}</strong>
            <span class="sf-ws-meta">
              page {{ entry.recipe.page }} · p={{ entry.recipe.priority }} · {{ entry.recipe.outProvider }}{{ entry.recipe.outId }} ×{{ entry.recipe.outAmount }}
            </span>
          </div>
          <div class="sf-btn-group">
            <button class="sf-btn sf-btn-sm" @click="loadFromWorkspace(entry)">{{ t('载入', 'Load') }}</button>
            <button class="sf-btn sf-btn-sm" @click="duplicateWorkspaceEntry(entry)">{{ t('复制', 'Duplicate') }}</button>
            <button class="sf-btn sf-btn-bad sf-btn-sm" @click="deleteWorkspaceEntry(entry.key)">{{ t('删除', 'Delete') }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sf-editor {
  max-width: 1440px;
  margin: 0 auto;
  padding: 24px 20px 64px;
  color: var(--vp-c-text-1);
}
.sf-hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}
.sf-hero h1 {
  margin: 0;
  font-size: 26px;
  line-height: 1.25;
  font-weight: 700;
}
.sf-sub {
  margin: 6px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.sf-hero-actions, .sf-btn-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.sf-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 14px;
}
.sf-tab {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border-radius: 10px;
  padding: 8px 14px;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.sf-tab.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.sf-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
  gap: 16px;
  align-items: start;
}
.sf-card {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  border-radius: 14px;
  padding: 16px;
}
.sf-sticky {
  position: sticky;
  top: 76px;
}
.sf-card h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}
.sf-card h3 {
  margin: 0 0 10px;
  font-size: 14px;
  font-weight: 600;
}
.sf-card-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.sf-section {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
}
.sf-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}
.sf-row3 {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.sf-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 10px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.sf-editor input,
.sf-editor select,
.sf-editor textarea {
  width: 100%;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  padding: 7px 10px;
  font-size: 13px;
  font-family: inherit;
  outline: none;
}
.sf-editor input:focus,
.sf-editor select:focus,
.sf-editor textarea:focus {
  border-color: var(--vp-c-brand-1);
}
.sf-editor input:disabled {
  opacity: 0.55;
}
.sf-yaml {
  min-height: 460px;
  font-family: var(--vp-font-family-mono), monospace !important;
  font-size: 12.5px !important;
  line-height: 1.55;
  resize: vertical;
}
.sf-btn {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  border-radius: 8px;
  padding: 7px 12px;
  font-size: 13px;
  cursor: pointer;
}
.sf-btn:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.sf-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.sf-btn-sm {
  padding: 5px 9px;
  font-size: 12px;
}
.sf-btn-primary {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: #fff;
}
.sf-btn-bad {
  color: #e05252;
  border-color: rgba(224, 82, 82, 0.35);
}
.sf-inline-row {
  display: grid;
  grid-template-columns: 1fr 120px auto;
  gap: 8px;
  margin-bottom: 8px;
}
.sf-mat {
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-alt);
  border-radius: 10px;
  padding: 9px;
  margin-bottom: 8px;
}
.sf-mat-top {
  display: grid;
  grid-template-columns: 130px 1fr 76px auto;
  gap: 8px;
  align-items: center;
}
.sf-mat-btns {
  display: flex;
  gap: 4px;
}
.sf-mat-name {
  margin-top: 7px;
}
.sf-check {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.sf-check input {
  width: auto;
}
.sf-chest-title {
  background: #23272e;
  border: 1px solid #3c434f;
  border-bottom: 0;
  border-radius: 10px 10px 0 0;
  padding: 6px 10px;
  font-family: var(--vp-font-family-mono), monospace;
  font-size: 13px;
  margin-top: 8px;
}
.sf-slot-grid {
  display: grid;
  grid-template-columns: repeat(9, minmax(0, 1fr));
  gap: 4px;
  background: #2b3038;
  border: 1px solid #3c434f;
  border-radius: 0 0 10px 10px;
  padding: 8px;
}
.sf-slot {
  aspect-ratio: 1;
  border: 1px solid #4d5563;
  background: #1b1f25;
  border-radius: 6px;
  color: #aeb6c2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  font-size: 11px;
  line-height: 1.1;
}
.sf-slot:hover { border-color: #93a1b5; }
.sf-slot-num { font-size: 10px; opacity: 0.85; }
.sf-slot-badge { font-weight: 700; font-size: 10px; }
.sf-slot.is-filler { background: #262c36; color: #7e8896; }
.sf-slot.is-material { background: #1f4568; border-color: #4f8bc2; color: #dceeff; }
.sf-slot.is-output { background: #6b4e16; border-color: #d6a43c; color: #ffebc0; }
.sf-slot.is-forge { background: #1c5338; border-color: #43a372; color: #ccf7de; }
.sf-slot.is-back { background: #5c2730; border-color: #c75a6b; color: #ffd4dc; }
.sf-slot.is-overlap { outline: 2px solid #ff5f5f; outline-offset: -2px; }
.sf-legend {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 8px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.sf-dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  margin-right: 4px;
  vertical-align: middle;
}
.sf-dot.is-output { background: #d6a43c; }
.sf-dot.is-material { background: #4f8bc2; }
.sf-dot.is-forge { background: #43a372; }
.sf-dot.is-back { background: #c75a6b; }
.sf-dot.is-filler { background: #4d5563; }
.sf-mc-preview {
  margin-top: 12px;
}
.sf-mc-label {
  font-size: 12px;
  color: var(--vp-c-text-2);
  margin-bottom: 6px;
}
.sf-mc-tooltip {
  background: #120816;
  border: 2px solid #3c1c6e;
  border-radius: 8px;
  padding: 9px 12px;
  font-family: var(--vp-font-family-mono), monospace;
  font-size: 12.5px;
  line-height: 1.5;
  min-height: 52px;
}
.sf-mc-line {
  white-space: pre-wrap;
  min-height: 1.2em;
}
.sf-issues {
  border: 1px solid rgba(235, 160, 40, 0.45);
  background: rgba(235, 160, 40, 0.08);
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 12px;
  font-size: 13px;
}
.sf-issues ul {
  margin: 6px 0 0;
  padding-left: 18px;
}
.sf-issues li.error { color: #e05252; }
.sf-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 4px;
  margin-right: 6px;
  border: 1px solid currentColor;
}
.sf-status {
  margin-bottom: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
  font-size: 13px;
}
.sf-status.good { border-color: #36a374; color: #36a374; }
.sf-status.bad { border-color: #e05252; color: #e05252; }
.sf-ws-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.sf-ws-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  border-radius: 10px;
  padding: 10px 12px;
}
.sf-ws-item.active {
  border-color: var(--vp-c-brand-1);
}
.sf-ws-meta {
  display: inline-block;
  margin-left: 10px;
  font-size: 12px;
  color: var(--vp-c-text-2);
}
.sf-empty {
  color: var(--vp-c-text-2);
  font-size: 13px;
  padding: 16px 0 4px;
}
.sf-hidden { display: none; }
@media (max-width: 960px) {
  .sf-grid { grid-template-columns: 1fr; }
  .sf-sticky { position: static; }
  .sf-row, .sf-row3, .sf-mat-top { grid-template-columns: 1fr; }
}
</style>
