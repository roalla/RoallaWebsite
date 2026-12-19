import { permanentRedirect } from 'next/navigation'

type Props = { params: Promise<{ locale: string }> }

export default async function StrategicRelationshipsRedirect({ params }: Props) {
  const { locale } = await params
  permanentRedirect(`/${locale}/partners#strategic-relationships`)
}
