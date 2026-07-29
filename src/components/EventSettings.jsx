import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useLang } from '../context/LangContext'
import EventForm from './EventForm'

export default function EventSettings({ event, onUpdate }) {
  const { t } = useLang()
  const [saved, setSaved] = useState(false)

  async function handleSubmit(payload) {
    setSaved(false)
    const { error } = await supabase
      .from('events')
      .update({ ...payload, updated_at: new Date().toISOString() })
      .eq('id', event.id)

    if (error) return error.message || t('errors.saveFailed')

    onUpdate(payload)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <>
      <EventForm event={event} submitLabel={t('save')} onSubmit={handleSubmit} />
      {saved && <div className="toast">{t('saved')}</div>}
    </>
  )
}
