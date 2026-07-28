'use client'

import { useState, useTransition, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  Eye, EyeOff, Trash2, Plus, ChevronDown, ChevronUp,
  CheckCircle2, Clock, RefreshCw, AlertCircle, Loader2,
} from 'lucide-react'
import { toggleFormationPublished, addVideo, deleteVideo, createFormation } from './actions'

// ─── Types ────────────────────────────────────────────────────────────────────

export type AdminFormation = {
  id: string
  title: string
  description: string | null
  price_cents: number
  stripe_price_id: string
  is_published: boolean
  created_at: string
}

export type AdminVideo = {
  id: string
  formation_id: string
  title: string
  cloudflare_video_id: string
  order_index: number
  duration_seconds: number | null
  notes: string | null
}

export type AdminUser = {
  id: string
  email: string
  full_name: string | null
  created_at: string
  purchased_formations: string[]
}

export type AdminPurchase = {
  id: string
  user_email: string
  formation_title: string
  amount_cents: number
  status: string
  created_at: string
}

type Tab = 'formations' | 'videos' | 'users' | 'purchases'

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmtPrice(cents: number) {
  return (cents / 100).toFixed(2).replace('.', ',') + ' €'
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('fr-BE', {
    day: 'numeric', month: 'short', year: 'numeric',
  })
}

function fmtDuration(secs: number | null) {
  if (!secs) return '—'
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${String(s).padStart(2, '0')}`
}

const STATUS_LABELS: Record<string, string> = {
  completed: 'Complété',
  pending: 'En attente',
  refunded: 'Remboursé',
}

// ─── Shared UI ────────────────────────────────────────────────────────────────

function Th({ children }: { children?: React.ReactNode }) {
  return (
    <th
      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider"
      style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)', borderBottom: '1px solid rgba(26,60,46,0.08)' }}
    >
      {children}
    </th>
  )
}

function Td({ children, mono }: { children: React.ReactNode; mono?: boolean }) {
  return (
    <td
      className="px-4 py-3 text-sm"
      style={{ color: 'var(--charcoal-mid)', fontFamily: mono ? 'monospace' : 'var(--font-body)', borderBottom: '1px solid rgba(26,60,46,0.05)' }}
    >
      {children}
    </td>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="rounded-sm overflow-hidden"
      style={{ border: '1px solid rgba(26,60,46,0.08)', background: '#fff' }}
    >
      {children}
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-lg font-semibold mb-5" style={{ fontFamily: 'var(--font-display)', color: 'var(--green-deep)' }}>
      {children}
    </h2>
  )
}

function Toast({ msg, ok }: { msg: string; ok: boolean }) {
  return (
    <div
      className="flex items-center gap-2 px-4 py-2 rounded-sm text-sm mb-4"
      style={{
        background: ok ? 'rgba(45,106,79,0.08)' : 'rgba(185,28,28,0.08)',
        border: `1px solid ${ok ? 'rgba(45,106,79,0.2)' : 'rgba(185,28,28,0.2)'}`,
        color: ok ? 'var(--green-mid)' : '#B91C1C',
        fontFamily: 'var(--font-body)',
      }}
    >
      {ok ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
      {msg}
    </div>
  )
}

// ─── Tab: Formations ──────────────────────────────────────────────────────────

const EMPTY_FORMATION_FORM = {
  id: '', title: '', description: '', price_euros: '', stripe_price_id: '',
}

function FormationsTab({ formations }: { formations: AdminFormation[] }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [feedback, setFeedback] = useState<{ msg: string; ok: boolean } | null>(null)
  const [togglingId, setTogglingId] = useState<string | null>(null)
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [createForm, setCreateForm] = useState(EMPTY_FORMATION_FORM)

  const inputStyle = {
    background: 'var(--cream)',
    border: '1px solid rgba(26,60,46,0.15)',
    fontFamily: 'var(--font-body)',
    color: 'var(--charcoal)',
    borderRadius: '2px',
  }

  async function handleToggle(id: string, current: boolean) {
    setTogglingId(id)
    setFeedback(null)
    startTransition(async () => {
      const res = await toggleFormationPublished(id, current)
      if ('error' in res) {
        setFeedback({ msg: (res as { error: string }).error, ok: false })
      } else {
        setFeedback({ msg: 'Statut mis à jour.', ok: true })
        router.refresh()
      }
      setTogglingId(null)
    })
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault()
    setFeedback(null)
    const fd = new FormData()
    Object.entries(createForm).forEach(([k, v]) => fd.set(k, v))
    startTransition(async () => {
      const res = await createFormation(fd)
      if ('error' in res) {
        setFeedback({ msg: (res as { error: string }).error, ok: false })
      } else {
        setFeedback({ msg: 'Formation créée (brouillon). Publiez-la quand elle est prête.', ok: true })
        setCreateForm(EMPTY_FORMATION_FORM)
        setShowCreateForm(false)
        router.refresh()
      }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionTitle>Formations ({formations.length})</SectionTitle>
        <button
          onClick={() => { setShowCreateForm(v => !v); setFeedback(null) }}
          className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm transition-colors"
          style={{
            background: showCreateForm ? 'var(--cream-dark)' : 'var(--green-deep)',
            color: showCreateForm ? 'var(--charcoal-mid)' : 'var(--cream)',
            fontFamily: 'var(--font-body)',
            border: 'none',
            cursor: 'pointer',
          }}
        >
          <Plus size={14} />
          {showCreateForm ? 'Annuler' : 'Nouvelle formation'}
        </button>
      </div>

      {feedback && <Toast msg={feedback.msg} ok={feedback.ok} />}

      {/* Formulaire de création */}
      {showCreateForm && (
        <Card>
          <div className="px-5 py-4 border-b" style={{ borderColor: 'rgba(26,60,46,0.07)', background: 'var(--cream)' }}>
            <h3 className="text-sm font-semibold" style={{ fontFamily: 'var(--font-body)', color: 'var(--green-deep)' }}>
              Nouvelle formation
            </h3>
          </div>
          <form onSubmit={handleCreate} className="p-5">
            <div className="grid sm:grid-cols-2 gap-4 mb-4">

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Titre *
                </label>
                <input
                  type="text"
                  required
                  value={createForm.title}
                  onChange={e => setCreateForm(p => ({ ...p, title: e.target.value }))}
                  placeholder="Optimiser son PEB"
                  className="w-full px-3 py-2 text-sm outline-none"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  ID (slug) *
                </label>
                <input
                  type="text"
                  required
                  value={createForm.id}
                  onChange={e => setCreateForm(p => ({ ...p, id: e.target.value.toLowerCase().replace(/\s+/g, '-') }))}
                  placeholder="optimiser-son-peb"
                  className="w-full px-3 py-2 text-sm font-mono outline-none"
                  style={inputStyle}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Identifiant unique, sans espaces ni accents
                </p>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Description
                </label>
                <textarea
                  rows={2}
                  value={createForm.description}
                  onChange={e => setCreateForm(p => ({ ...p, description: e.target.value }))}
                  placeholder="Courte description affichée sur la page formation…"
                  className="w-full px-3 py-2 text-sm outline-none resize-none"
                  style={inputStyle}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Prix TTC (€) *
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  value={createForm.price_euros}
                  onChange={e => setCreateForm(p => ({ ...p, price_euros: e.target.value }))}
                  placeholder="49.00"
                  className="w-full px-3 py-2 text-sm outline-none"
                  style={inputStyle}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  TVA 21% gérée par Stripe Tax
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Stripe Price ID *
                </label>
                <input
                  type="text"
                  required
                  value={createForm.stripe_price_id}
                  onChange={e => setCreateForm(p => ({ ...p, stripe_price_id: e.target.value.trim() }))}
                  placeholder="price_1ABC…"
                  className="w-full px-3 py-2 text-sm font-mono outline-none"
                  style={inputStyle}
                />
                <p className="text-xs mt-1" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Créez d'abord le produit sur{' '}
                  <a href="https://dashboard.stripe.com/products" target="_blank" rel="noreferrer"
                    className="underline" style={{ color: 'var(--green-mid)' }}>
                    dashboard.stripe.com/products
                  </a>
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid rgba(26,60,46,0.07)' }}>
              <button
                type="submit"
                disabled={pending}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm disabled:opacity-60"
                style={{ background: 'var(--green-deep)', color: 'var(--cream)', fontFamily: 'var(--font-body)', cursor: 'pointer', border: 'none' }}
              >
                {pending ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
                Créer (brouillon)
              </button>
              <p className="text-xs" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                La formation sera créée en brouillon — publiez-la ensuite dans le tableau.
              </p>
            </div>
          </form>
        </Card>
      )}

      {/* Tableau des formations existantes */}
      <Card>
        <table className="w-full">
          <thead style={{ background: 'var(--cream)' }}>
            <tr>
              <Th>Titre</Th>
              <Th>Prix TTC</Th>
              <Th>Prix HTVA</Th>
              <Th>Stripe Price ID</Th>
              <Th>Statut</Th>
              <Th>Créée le</Th>
              <Th>Action</Th>
            </tr>
          </thead>
          <tbody>
            {formations.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Aucune formation — créez-en une avec le bouton ci-dessus.
                </td>
              </tr>
            )}
            {formations.map(f => (
              <tr key={f.id} style={{ opacity: pending && togglingId === f.id ? 0.5 : 1, transition: 'opacity 0.2s' }}>
                <Td>
                  <div>
                    <span className="font-medium" style={{ color: 'var(--charcoal)' }}>{f.title}</span>
                    <span className="block text-xs mt-0.5 font-mono" style={{ color: 'var(--gray-warm)' }}>{f.id}</span>
                  </div>
                </Td>
                <Td>{fmtPrice(f.price_cents)}</Td>
                <Td>{fmtPrice(Math.round(f.price_cents / 1.21))}</Td>
                <Td mono>{f.stripe_price_id}</Td>
                <Td>
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-xs font-medium"
                    style={{
                      background: f.is_published ? 'rgba(82,183,136,0.12)' : 'rgba(122,122,114,0.1)',
                      color: f.is_published ? 'var(--green-mid)' : 'var(--gray-warm)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: f.is_published ? 'var(--green-mid)' : 'var(--gray-warm)' }} />
                    {f.is_published ? 'Publié' : 'Brouillon'}
                  </span>
                </Td>
                <Td>{fmtDate(f.created_at)}</Td>
                <Td>
                  <button
                    onClick={() => handleToggle(f.id, f.is_published)}
                    disabled={pending && togglingId === f.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors"
                    style={{
                      border: '1px solid rgba(26,60,46,0.15)',
                      background: 'transparent',
                      color: 'var(--charcoal-mid)',
                      fontFamily: 'var(--font-body)',
                      cursor: 'pointer',
                    }}
                  >
                    {pending && togglingId === f.id
                      ? <Loader2 size={12} className="animate-spin" />
                      : f.is_published ? <EyeOff size={12} /> : <Eye size={12} />
                    }
                    {f.is_published ? 'Masquer' : 'Publier'}
                  </button>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

// ─── Tab: Vidéos ──────────────────────────────────────────────────────────────

type VideoFormState = {
  formation_id: string
  title: string
  cloudflare_video_id: string
  order_index: string
  duration_seconds: string
  notes: string
}

function VideosTab({ videos, formations }: { videos: AdminVideo[]; formations: AdminFormation[] }) {
  const router = useRouter()
  const [pending, startTransition] = useTransition()
  const [feedback, setFeedback] = useState<{ msg: string; ok: boolean } | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const [form, setForm] = useState<VideoFormState>({
    formation_id: formations[0]?.id ?? '',
    title: '',
    cloudflare_video_id: '',
    order_index: '1',
    duration_seconds: '',
    notes: '',
  })

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleAddVideo(e: React.FormEvent) {
    e.preventDefault()
    setFeedback(null)
    const fd = new FormData()
    Object.entries(form).forEach(([k, v]) => fd.set(k, v))
    startTransition(async () => {
      const res = await addVideo(fd)
      if ('error' in res) {
        setFeedback({ msg: (res as { error: string }).error, ok: false })
      } else {
        setFeedback({ msg: 'Vidéo ajoutée avec succès.', ok: true })
        setForm(prev => ({ ...prev, title: '', cloudflare_video_id: '', duration_seconds: '', notes: '' }))
        router.refresh()
      }
    })
  }

  async function handleDelete(id: string) {
    if (!confirm('Supprimer cette vidéo ?')) return
    setDeletingId(id)
    setFeedback(null)
    startTransition(async () => {
      const res = await deleteVideo(id)
      if ('error' in res) {
        setFeedback({ msg: (res as { error: string }).error, ok: false })
      } else {
        setFeedback({ msg: 'Vidéo supprimée.', ok: true })
        router.refresh()
      }
      setDeletingId(null)
    })
  }

  const videosByFormation = formations.map(f => ({
    formation: f,
    videos: videos.filter(v => v.formation_id === f.id).sort((a, b) => a.order_index - b.order_index),
  }))

  const inputStyle = {
    background: 'var(--cream)',
    border: '1px solid rgba(26,60,46,0.15)',
    fontFamily: 'var(--font-body)',
    color: 'var(--charcoal)',
    borderRadius: '2px',
  }

  return (
    <div className="space-y-6">
      <SectionTitle>Vidéos par formation</SectionTitle>
      {feedback && <Toast msg={feedback.msg} ok={feedback.ok} />}

      {/* Ajouter une vidéo */}
      <Card>
        <div className="px-5 py-4 border-b" style={{ borderColor: 'rgba(26,60,46,0.07)', background: 'var(--cream)' }}>
          <h3 className="text-sm font-semibold flex items-center gap-2" style={{ fontFamily: 'var(--font-body)', color: 'var(--green-deep)' }}>
            <Plus size={14} /> Ajouter une vidéo
          </h3>
        </div>
        <form ref={formRef} onSubmit={handleAddVideo} className="p-5">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            <div className="lg:col-span-3 sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Formation *
              </label>
              <select
                name="formation_id"
                value={form.formation_id}
                onChange={handleFormChange}
                required
                className="w-full px-3 py-2 text-sm outline-none appearance-none"
                style={inputStyle}
              >
                {formations.map(f => (
                  <option key={f.id} value={f.id}>{f.title}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Titre *
              </label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleFormChange}
                required
                placeholder="Introduction au certificat PEB"
                className="w-full px-3 py-2 text-sm outline-none"
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Ordre *
              </label>
              <input
                type="number"
                name="order_index"
                value={form.order_index}
                onChange={handleFormChange}
                required
                min="1"
                className="w-full px-3 py-2 text-sm outline-none"
                style={inputStyle}
              />
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Cloudflare Video ID *
              </label>
              <input
                type="text"
                name="cloudflare_video_id"
                value={form.cloudflare_video_id}
                onChange={handleFormChange}
                required
                placeholder="abc123def456..."
                className="w-full px-3 py-2 text-sm font-mono outline-none"
                style={inputStyle}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Durée (secondes)
              </label>
              <input
                type="number"
                name="duration_seconds"
                value={form.duration_seconds}
                onChange={handleFormChange}
                min="0"
                placeholder="330"
                className="w-full px-3 py-2 text-sm outline-none"
                style={inputStyle}
              />
            </div>

            <div className="lg:col-span-3 sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                Notes (admin)
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                rows={2}
                placeholder="Ressources à partager, points importants, instructions de tournage…"
                className="w-full px-3 py-2 text-sm outline-none resize-none"
                style={inputStyle}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm transition-opacity disabled:opacity-60"
            style={{ background: 'var(--green-deep)', color: 'var(--cream)', fontFamily: 'var(--font-body)', cursor: 'pointer' }}
          >
            {pending ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
            Ajouter
          </button>
        </form>
      </Card>

      {/* Liste par formation */}
      {videosByFormation.map(({ formation, videos: fVideos }) => (
        <Card key={formation.id}>
          <button
            type="button"
            onClick={() => setCollapsed(prev => ({ ...prev, [formation.id]: !prev[formation.id] }))}
            className="w-full flex items-center justify-between px-5 py-3.5 text-left"
            style={{ background: 'var(--cream)', borderBottom: collapsed[formation.id] ? 'none' : '1px solid rgba(26,60,46,0.07)' }}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold" style={{ fontFamily: 'var(--font-body)', color: 'var(--green-deep)' }}>
                {formation.title}
              </span>
              <span
                className="px-2 py-0.5 rounded-sm text-xs"
                style={{ background: 'rgba(26,60,46,0.07)', color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}
              >
                {fVideos.length} vidéo{fVideos.length !== 1 ? 's' : ''}
              </span>
            </div>
            {collapsed[formation.id] ? <ChevronDown size={14} style={{ color: 'var(--gray-warm)' }} /> : <ChevronUp size={14} style={{ color: 'var(--gray-warm)' }} />}
          </button>

          {!collapsed[formation.id] && (
            <table className="w-full">
              <thead>
                <tr style={{ background: 'var(--cream)' }}>
                  <Th>#</Th>
                  <Th>Titre</Th>
                  <Th>Cloudflare Video ID</Th>
                  <Th>Durée</Th>
                  <Th>Notes</Th>
                  <Th></Th>
                </tr>
              </thead>
              <tbody>
                {fVideos.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-sm" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                      Aucune vidéo — utilisez le formulaire ci-dessus pour en ajouter.
                    </td>
                  </tr>
                )}
                {fVideos.map(v => (
                  <tr key={v.id} style={{ opacity: pending && deletingId === v.id ? 0.4 : 1, transition: 'opacity 0.2s' }}>
                    <Td>
                      <span className="font-mono font-medium" style={{ color: 'var(--charcoal)' }}>{v.order_index}</span>
                    </Td>
                    <Td>{v.title}</Td>
                    <Td mono>{v.cloudflare_video_id}</Td>
                    <Td>{fmtDuration(v.duration_seconds)}</Td>
                    <Td>
                      {v.notes
                        ? <span title={v.notes} style={{ color: 'var(--charcoal-mid)' }}>{v.notes.length > 40 ? v.notes.slice(0, 40) + '…' : v.notes}</span>
                        : <span style={{ color: 'var(--gray-warm)' }}>—</span>
                      }
                    </Td>
                    <Td>
                      <button
                        onClick={() => handleDelete(v.id)}
                        disabled={pending && deletingId === v.id}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-sm text-xs transition-colors hover:bg-red-50"
                        style={{ color: '#B91C1C', fontFamily: 'var(--font-body)', cursor: 'pointer' }}
                      >
                        {pending && deletingId === v.id
                          ? <Loader2 size={11} className="animate-spin" />
                          : <Trash2 size={11} />
                        }
                        Supprimer
                      </button>
                    </Td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      ))}
    </div>
  )
}

// ─── Tab: Utilisateurs ────────────────────────────────────────────────────────

function UsersTab({ users }: { users: AdminUser[] }) {
  const [search, setSearch] = useState('')

  const filtered = users.filter(u =>
    search === '' ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    (u.full_name ?? '').toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <SectionTitle>Utilisateurs ({users.length})</SectionTitle>

      <input
        type="search"
        placeholder="Rechercher par email ou nom…"
        value={search}
        onChange={e => setSearch(e.target.value)}
        className="w-full max-w-sm px-3 py-2 text-sm outline-none rounded-sm mb-4"
        style={{
          border: '1px solid rgba(26,60,46,0.15)',
          background: '#fff',
          fontFamily: 'var(--font-body)',
          color: 'var(--charcoal)',
        }}
      />

      <Card>
        <table className="w-full">
          <thead style={{ background: 'var(--cream)' }}>
            <tr>
              <Th>Email</Th>
              <Th>Nom</Th>
              <Th>Inscription</Th>
              <Th>Formations achetées</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-sm" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Aucun utilisateur
                </td>
              </tr>
            )}
            {filtered.map(u => (
              <tr key={u.id}>
                <Td>
                  <a href={`mailto:${u.email}`} className="hover:underline" style={{ color: 'var(--green-mid)' }}>
                    {u.email}
                  </a>
                </Td>
                <Td>{u.full_name ?? <span style={{ color: 'var(--gray-warm)' }}>—</span>}</Td>
                <Td>{fmtDate(u.created_at)}</Td>
                <Td>
                  {u.purchased_formations.length === 0 ? (
                    <span style={{ color: 'var(--gray-warm)' }}>Aucune</span>
                  ) : (
                    <div className="flex flex-wrap gap-1">
                      {u.purchased_formations.map((title, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-sm text-xs"
                          style={{ background: 'rgba(82,183,136,0.1)', color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}
                        >
                          {title}
                        </span>
                      ))}
                    </div>
                  )}
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

// ─── Tab: Achats ──────────────────────────────────────────────────────────────

function PurchasesTab({ purchases }: { purchases: AdminPurchase[] }) {
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending' | 'refunded'>('all')

  const filtered = filter === 'all' ? purchases : purchases.filter(p => p.status === filter)

  const total = filtered.reduce((sum, p) => sum + (p.status === 'completed' ? p.amount_cents : 0), 0)

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <SectionTitle>Achats ({filtered.length})</SectionTitle>
        {filter === 'all' || filter === 'completed' ? (
          <span className="text-sm font-medium" style={{ color: 'var(--green-mid)', fontFamily: 'var(--font-body)' }}>
            CA complétés : {fmtPrice(total)}
          </span>
        ) : null}
      </div>

      {/* Filtres */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {(['all', 'completed', 'pending', 'refunded'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3 py-1.5 rounded-sm text-xs font-medium transition-colors"
            style={{
              fontFamily: 'var(--font-body)',
              background: filter === f ? 'var(--green-deep)' : 'var(--cream-dark)',
              color: filter === f ? 'var(--cream)' : 'var(--charcoal-mid)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {f === 'all' ? 'Tous' : STATUS_LABELS[f] ?? f}
          </button>
        ))}
      </div>

      <Card>
        <table className="w-full">
          <thead style={{ background: 'var(--cream)' }}>
            <tr>
              <Th>Email</Th>
              <Th>Formation</Th>
              <Th>Montant TTC</Th>
              <Th>Statut</Th>
              <Th>Date</Th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm" style={{ color: 'var(--gray-warm)', fontFamily: 'var(--font-body)' }}>
                  Aucun achat
                </td>
              </tr>
            )}
            {filtered.map(p => (
              <tr key={p.id}>
                <Td>
                  <a href={`mailto:${p.user_email}`} className="hover:underline" style={{ color: 'var(--green-mid)' }}>
                    {p.user_email}
                  </a>
                </Td>
                <Td>{p.formation_title}</Td>
                <Td>
                  <span className="font-medium" style={{ color: 'var(--charcoal)' }}>
                    {fmtPrice(p.amount_cents)}
                  </span>
                </Td>
                <Td>
                  <span
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm text-xs font-medium"
                    style={{
                      background:
                        p.status === 'completed' ? 'rgba(82,183,136,0.12)' :
                        p.status === 'refunded' ? 'rgba(185,28,28,0.08)' :
                        'rgba(201,151,42,0.1)',
                      color:
                        p.status === 'completed' ? 'var(--green-mid)' :
                        p.status === 'refunded' ? '#B91C1C' :
                        '#92600A',
                    }}
                  >
                    {p.status === 'completed' && <CheckCircle2 size={10} />}
                    {p.status === 'pending' && <Clock size={10} />}
                    {p.status === 'refunded' && <RefreshCw size={10} />}
                    {STATUS_LABELS[p.status] ?? p.status}
                  </span>
                </Td>
                <Td>{fmtDate(p.created_at)}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}

// ─── Root client component ────────────────────────────────────────────────────

const TABS: { id: Tab; label: string; count?: number }[] = [
  { id: 'formations', label: 'Formations' },
  { id: 'videos', label: 'Vidéos' },
  { id: 'users', label: 'Utilisateurs' },
  { id: 'purchases', label: 'Achats' },
]

export default function AdminClient({
  formations,
  videos,
  users,
  purchases,
}: {
  formations: AdminFormation[]
  videos: AdminVideo[]
  users: AdminUser[]
  purchases: AdminPurchase[]
}) {
  const [activeTab, setActiveTab] = useState<Tab>('formations')
  const router = useRouter()

  const counts: Record<Tab, number> = {
    formations: formations.length,
    videos: videos.length,
    users: users.length,
    purchases: purchases.length,
  }

  return (
    <div style={{ background: 'var(--cream)', minHeight: '100vh', paddingTop: '80px' }}>
      {/* Top bar */}
      <div style={{ background: 'var(--green-deep)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between py-5">
            <div>
              <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'rgba(248,244,238,0.4)', fontFamily: 'var(--font-body)' }}>
                Interface
              </p>
              <h1 className="text-xl font-light" style={{ fontFamily: 'var(--font-display)', color: 'var(--cream)' }}>
                Administration PEB<em style={{ color: 'var(--gold-light)', fontStyle: 'italic' }}>+</em>
              </h1>
            </div>
            <button
              onClick={() => router.refresh()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs transition-opacity hover:opacity-80"
              style={{ border: '1px solid rgba(248,244,238,0.15)', color: 'rgba(248,244,238,0.7)', fontFamily: 'var(--font-body)', cursor: 'pointer', background: 'transparent' }}
            >
              <RefreshCw size={12} />
              Actualiser
            </button>
          </div>

          {/* Onglets */}
          <div className="flex gap-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all relative"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: activeTab === tab.id ? 'var(--cream)' : 'rgba(248,244,238,0.45)',
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom: activeTab === tab.id ? '2px solid var(--gold-light)' : '2px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {tab.label}
                <span
                  className="px-1.5 py-0.5 rounded-sm text-xs"
                  style={{
                    background: activeTab === tab.id ? 'rgba(248,244,238,0.12)' : 'rgba(248,244,238,0.06)',
                    color: activeTab === tab.id ? 'var(--cream)' : 'rgba(248,244,238,0.3)',
                    fontFamily: 'monospace',
                  }}
                >
                  {counts[tab.id]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contenu */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10">
        {activeTab === 'formations' && <FormationsTab formations={formations} />}
        {activeTab === 'videos' && <VideosTab videos={videos} formations={formations} />}
        {activeTab === 'users' && <UsersTab users={users} />}
        {activeTab === 'purchases' && <PurchasesTab purchases={purchases} />}
      </div>
    </div>
  )
}
