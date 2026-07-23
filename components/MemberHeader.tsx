import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import MemberHeaderClient from './MemberHeaderClient'

export default async function MemberHeader() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let firstName: string | null = null
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .single()

    firstName =
      profile?.full_name?.split(' ')[0] ??
      user.email?.split('@')[0] ??
      null
  }

  return <MemberHeaderClient firstName={firstName} />
}
