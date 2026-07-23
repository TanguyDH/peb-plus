import MemberHeader from '@/components/MemberHeader'

export default function MemberLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <MemberHeader />
      <main className="flex-1">{children}</main>
    </>
  )
}
