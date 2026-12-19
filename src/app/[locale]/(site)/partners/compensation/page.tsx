import { permanentRedirect } from 'next/navigation'

type Props = { params: Promise<{ locale: string }> }

export default async function CompensationRedirect({ params }: Props) {
  const { locale } = await params
  permanentRedirect(`/${locale}/partners/evaluation-standard#compensation`)
}
