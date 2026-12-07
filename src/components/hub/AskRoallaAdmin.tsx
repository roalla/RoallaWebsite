'use client'

import { useMemo, useState } from 'react'
import { useTranslations } from 'next-intl'
import HubPageHeader from '@/components/hub/HubPageHeader'
import HubDatabaseNotice from '@/components/hub/HubDatabaseNotice'
import { guideRoutesList } from '@/lib/ask-roalla'
import type { AskRoallaRoutePhraseRecord, AskRoallaSourceRecord, AskRoallaUnresolvedRecord } from '@/lib/ask-roalla-types'

type Tab = 'knowledge' | 'misses' | 'try'

type EditorState = {
  id: string
  titleEn: string
  titleFr: string
  answerEn: string
  answerFr: string
  href: string
  route: string
  phrases: string
  isIndustry: boolean
  status: 'draft' | 'published'
  sortOrder: number
}

function toEditor(source?: AskRoallaSourceRecord | null): EditorState {
  return {
    id: source?.id ?? '',
    titleEn: source?.title[0] ?? '',
    titleFr: source?.title[1] ?? '',
    answerEn: source?.answer[0] ?? '',
    answerFr: source?.answer[1] ?? '',
    href: typeof source?.href === 'string' ? source.href : source?.href ? JSON.stringify(source.href) : '',
    route: source?.route ?? '',
    phrases: (source?.phrases ?? []).join('\n'),
    isIndustry: Boolean(source?.isIndustry),
    status: source?.status ?? 'draft',
    sortOrder: source?.sortOrder ?? 100,
  }
}

type Props = {
  initialSources: AskRoallaSourceRecord[]
  initialRoutes: AskRoallaRoutePhraseRecord[]
  initialMisses: AskRoallaUnresolvedRecord[]
  databaseReady: boolean
}

const field = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900'
const label = 'block text-xs font-semibold uppercase tracking-wide text-slate-500'

export default function AskRoallaAdmin({
  initialSources,
  initialRoutes,
  initialMisses,
  databaseReady,
}: Props) {
  const t = useTranslations('hub')
  const [tab, setTab] = useState<Tab>('knowledge')
  const [sources, setSources] = useState(initialSources)
  const [routes, setRoutes] = useState(initialRoutes)
  const [misses, setMisses] = useState(initialMisses)
  const [selectedId, setSelectedId] = useState(initialSources[0]?.id ?? '')
  const [editor, setEditor] = useState<EditorState>(toEditor(initialSources[0] ?? null))
  const [routeEditId, setRouteEditId] = useState(initialRoutes[0]?.routeId ?? 'calls')
  const [routePhrases, setRoutePhrases] = useState(
    (initialRoutes.find((entry) => entry.routeId === (initialRoutes[0]?.routeId ?? 'calls'))?.phrases ?? []).join('\n'),
  )
  const [tryQuestion, setTryQuestion] = useState('How do voice services relate to UCaaS?')
  const [tryResult, setTryResult] = useState<string>('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const selectedRoute = useMemo(
    () => routes.find((entry) => entry.routeId === routeEditId) ?? null,
    [routes, routeEditId],
  )

  function resetFeedback() {
    setMessage(null)
    setError(null)
  }

  function loadSource(id: string) {
    const source = sources.find((entry) => entry.id === id) ?? null
    setSelectedId(id)
    setEditor(toEditor(source))
    resetFeedback()
  }

  async function saveSource() {
    if (!databaseReady || pending) return
    setPending(true)
    resetFeedback()
    try {
      const hrefValue = editor.href.trim().startsWith('{')
        ? JSON.parse(editor.href)
        : editor.href.trim()
      const res = await fetch('/api/hub/ask-roalla/sources', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: editor.id,
          titleEn: editor.titleEn,
          titleFr: editor.titleFr,
          answerEn: editor.answerEn,
          answerFr: editor.answerFr,
          href: hrefValue,
          route: editor.route || null,
          phrases: editor.phrases.split('\n'),
          isIndustry: editor.isIndustry,
          status: editor.status,
          sortOrder: editor.sortOrder,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed')
      const saved = data.source as AskRoallaSourceRecord
      setSources((current) => {
        const without = current.filter((entry) => entry.id !== saved.id)
        return [...without, saved].sort((a, b) => a.sortOrder - b.sortOrder || a.id.localeCompare(b.id))
      })
      setSelectedId(saved.id)
      setEditor(toEditor(saved))
      setMessage(t('askRoallaSaved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setPending(false)
    }
  }

  async function deleteSource() {
    if (!databaseReady || !editor.id || pending) return
    if (!window.confirm(`Delete source “${editor.id}”?`)) return
    setPending(true)
    resetFeedback()
    try {
      const res = await fetch(`/api/hub/ask-roalla/sources?id=${encodeURIComponent(editor.id)}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Delete failed')
      const next = sources.filter((entry) => entry.id !== editor.id)
      setSources(next)
      loadSource(next[0]?.id ?? '')
      if (!next[0]) setEditor(toEditor(null))
      setMessage(t('askRoallaSaved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed')
    } finally {
      setPending(false)
    }
  }

  async function saveRoute() {
    if (!databaseReady || pending) return
    setPending(true)
    resetFeedback()
    try {
      const res = await fetch('/api/hub/ask-roalla/routes', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routeId: routeEditId,
          phrases: routePhrases.split('\n'),
          sortOrder: selectedRoute?.sortOrder ?? 100,
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Save failed')
      const saved = data.route as AskRoallaRoutePhraseRecord
      setRoutes((current) => {
        const without = current.filter((entry) => entry.routeId !== saved.routeId)
        return [...without, saved].sort((a, b) => a.sortOrder - b.sortOrder || a.routeId.localeCompare(b.routeId))
      })
      setMessage(t('askRoallaRoutesSaved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed')
    } finally {
      setPending(false)
    }
  }

  async function updateMiss(id: string, status: AskRoallaUnresolvedRecord['status'], sourceId?: string) {
    if (!databaseReady || pending) return
    setPending(true)
    resetFeedback()
    try {
      const res = await fetch('/api/hub/ask-roalla/misses', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, sourceId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Update failed')
      const miss = data.miss as AskRoallaUnresolvedRecord
      setMisses((current) => current.map((entry) => (entry.id === miss.id ? miss : entry)))
      if (status === 'drafted') {
        setTab('knowledge')
        setEditor({
          ...toEditor(null),
          id: '',
          titleEn: miss.question.slice(0, 80),
          phrases: miss.question,
          status: 'draft',
        })
        setSelectedId('')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed')
    } finally {
      setPending(false)
    }
  }

  async function suggestDraft(question: string) {
    if (pending) return
    setPending(true)
    resetFeedback()
    try {
      const res = await fetch('/api/hub/ask-roalla/suggest', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Suggestion failed')
      const draft = data.draft
      setTab('knowledge')
      setSelectedId('')
      setEditor({
        id: draft.id,
        titleEn: draft.titleEn,
        titleFr: draft.titleFr,
        answerEn: draft.answerEn,
        answerFr: draft.answerFr,
        href: draft.href,
        route: draft.route ?? '',
        phrases: (draft.phrases as string[]).join('\n'),
        isIndustry: false,
        status: 'draft',
        sortOrder: 100,
      })
      setMessage(t('askRoallaSaved'))
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Suggestion failed')
    } finally {
      setPending(false)
    }
  }

  async function runPreview() {
    if (pending) return
    setPending(true)
    resetFeedback()
    try {
      const res = await fetch('/api/hub/ask-roalla/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: tryQuestion, includeDrafts: true }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Preview failed')
      if (!data.preview && data.route !== 'clarify-calls') {
        setTryResult(t('askRoallaNoMatch'))
      } else if (data.route === 'clarify-calls') {
        setTryResult('Route: clarify-calls')
      } else {
        setTryResult(
          [
            data.source ? `Source: ${data.source}` : null,
            data.route ? `Route: ${data.route}` : null,
            data.preview?.sourceLabel ? `Label: ${data.preview.sourceLabel}` : null,
            data.preview?.text ?? null,
          ].filter(Boolean).join('\n\n'),
        )
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Preview failed')
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="space-y-6">
      <HubPageHeader title={t('askRoallaTitle')} subtitle={t('askRoallaSubtitle')} />
      {!databaseReady && <HubDatabaseNotice />}

      <div className="flex flex-wrap gap-2">
        {([
          ['knowledge', t('askRoallaTabKnowledge')],
          ['misses', t('askRoallaTabMisses')],
          ['try', t('askRoallaTabTry')],
        ] as const).map(([id, labelText]) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            className="min-h-11 rounded-full border border-slate-300 px-4 text-sm font-semibold text-slate-800 aria-pressed:border-primary-dark aria-pressed:bg-primary/10"
            onClick={() => setTab(id)}
          >
            {labelText}
          </button>
        ))}
      </div>

      {(message || error) && (
        <p role="status" className={`text-sm ${error ? 'text-red-700' : 'text-emerald-700'}`}>
          {error || message}
        </p>
      )}

      {tab === 'knowledge' && (
        <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="space-y-2">
            <button
              type="button"
              className="min-h-11 w-full rounded-lg border border-dashed border-slate-300 px-3 text-sm font-semibold text-slate-800"
              onClick={() => {
                setSelectedId('')
                setEditor(toEditor(null))
                resetFeedback()
              }}
            >
              {t('askRoallaNew')}
            </button>
            <ul className="max-h-[60vh] space-y-1 overflow-y-auto">
              {sources.map((source) => (
                <li key={source.id}>
                  <button
                    type="button"
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm ${selectedId === source.id ? 'bg-primary/10 font-semibold text-primary-dark' : 'hover:bg-slate-50'}`}
                    onClick={() => loadSource(source.id)}
                  >
                    <span className="block truncate">{source.title[0] || source.id}</span>
                    <span className="text-xs text-slate-500">{source.status} · {source.id}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="space-y-4 rounded-2xl border border-slate-200 p-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={label}>ID
                <input className={field} value={editor.id} onChange={(event) => setEditor({ ...editor, id: event.target.value })} disabled={Boolean(selectedId)} />
              </label>
              <label className={label}>Status
                <select className={field} value={editor.status} onChange={(event) => setEditor({ ...editor, status: event.target.value as 'draft' | 'published' })}>
                  <option value="draft">{t('askRoallaDraft')}</option>
                  <option value="published">{t('askRoallaPublish')}</option>
                </select>
              </label>
              <label className={label}>Title EN
                <input className={field} value={editor.titleEn} onChange={(event) => setEditor({ ...editor, titleEn: event.target.value })} />
              </label>
              <label className={label}>Title FR
                <input className={field} value={editor.titleFr} onChange={(event) => setEditor({ ...editor, titleFr: event.target.value })} />
              </label>
            </div>
            <label className={label}>Answer EN
              <textarea className={`${field} min-h-28`} value={editor.answerEn} onChange={(event) => setEditor({ ...editor, answerEn: event.target.value })} />
            </label>
            <label className={label}>Answer FR
              <textarea className={`${field} min-h-28`} value={editor.answerFr} onChange={(event) => setEditor({ ...editor, answerFr: event.target.value })} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={label}>Href
                <input className={field} value={editor.href} onChange={(event) => setEditor({ ...editor, href: event.target.value })} />
              </label>
              <label className={label}>Route
                <select className={field} value={editor.route} onChange={(event) => setEditor({ ...editor, route: event.target.value })}>
                  <option value="">None</option>
                  {guideRoutesList.map((route) => <option key={route} value={route}>{route}</option>)}
                </select>
              </label>
            </div>
            <label className={label}>{t('askRoallaPhrases')}
              <textarea className={`${field} min-h-32 font-mono`} value={editor.phrases} onChange={(event) => setEditor({ ...editor, phrases: event.target.value })} />
              <span className="mt-1 block text-xs font-normal normal-case tracking-normal text-slate-500">{t('askRoallaPhrasesHint')}</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-slate-800">
              <input type="checkbox" checked={editor.isIndustry} onChange={(event) => setEditor({ ...editor, isIndustry: event.target.checked })} />
              Industry context source
            </label>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={!databaseReady || pending} className="min-h-11 rounded-lg bg-primary-dark px-4 text-sm font-semibold text-white disabled:opacity-50" onClick={() => void saveSource()}>
                {pending ? t('askRoallaSaving') : t('askRoallaSave')}
              </button>
              <button type="button" disabled={pending} className="min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold" onClick={() => void suggestDraft(editor.titleEn || editor.phrases || tryQuestion)}>
                {t('askRoallaSuggest')}
              </button>
              {selectedId && (
                <button type="button" disabled={!databaseReady || pending} className="min-h-11 rounded-lg border border-red-300 px-4 text-sm font-semibold text-red-700 disabled:opacity-50" onClick={() => void deleteSource()}>
                  {t('askRoallaDelete')}
                </button>
              )}
            </div>

            <div className="border-t border-slate-200 pt-4">
              <h3 className="font-serif text-lg font-bold text-slate-950">{t('askRoallaRoutePhrases')}</h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-[180px_minmax(0,1fr)]">
                <select
                  className={field}
                  value={routeEditId}
                  onChange={(event) => {
                    const next = event.target.value
                    setRouteEditId(next)
                    setRoutePhrases((routes.find((entry) => entry.routeId === next)?.phrases ?? []).join('\n'))
                  }}
                >
                  {guideRoutesList.map((route) => <option key={route} value={route}>{route}</option>)}
                </select>
                <textarea className={`${field} min-h-28 font-mono`} value={routePhrases} onChange={(event) => setRoutePhrases(event.target.value)} />
              </div>
              <button type="button" disabled={!databaseReady || pending} className="mt-3 min-h-11 rounded-lg border border-slate-300 px-4 text-sm font-semibold disabled:opacity-50" onClick={() => void saveRoute()}>
                {t('askRoallaSave')}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'misses' && (
        <div className="space-y-3">
          {misses.length === 0 && <p className="text-sm text-slate-600">{t('askRoallaEmptyMisses')}</p>}
          {misses.map((miss) => (
            <article key={miss.id} className="rounded-2xl border border-slate-200 p-4">
              <p className="text-sm font-semibold text-slate-950">{miss.question}</p>
              <p className="mt-1 text-xs text-slate-500">{miss.language} · {miss.pagePath || '—'} · {miss.status} · {new Date(miss.createdAt).toLocaleString()}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button type="button" className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold" disabled={pending} onClick={() => void updateMiss(miss.id, 'drafted')}>
                  {t('askRoallaMissDraft')}
                </button>
                <button type="button" className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold" disabled={pending} onClick={() => void suggestDraft(miss.question)}>
                  {t('askRoallaSuggest')}
                </button>
                <button type="button" className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm font-semibold" disabled={pending} onClick={() => void updateMiss(miss.id, 'dismissed')}>
                  {t('askRoallaMissDismiss')}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {tab === 'try' && (
        <div className="max-w-2xl space-y-3 rounded-2xl border border-slate-200 p-4">
          <label className={label}>{t('askRoallaTryQuestion')}
            <input className={field} value={tryQuestion} onChange={(event) => setTryQuestion(event.target.value)} />
          </label>
          <button type="button" className="min-h-11 rounded-lg bg-primary-dark px-4 text-sm font-semibold text-white disabled:opacity-50" disabled={pending} onClick={() => void runPreview()}>
            {t('askRoallaTryRun')}
          </button>
          {tryResult && <pre className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm text-slate-800">{tryResult}</pre>}
        </div>
      )}
    </div>
  )
}
