import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import DigitalFamily from '@/components/DigitalFamily'
import JsonLd from '@/components/JsonLd'
import { digitalFamilyProducts } from '@/lib/digital-family'
import { buildPageMetadata, pageUrl } from '@/lib/page-metadata'
import { breadcrumbJsonLd, webPageJsonLd } from '@/lib/structured-data'

type Props = { params: Promise<{ locale: string }> }
const path = '/digital-family'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'digitalFamily' })

  return buildPageMetadata({
    locale,
    path,
    title: t('metadataTitle'),
    description: t('metadataDescription'),
  })
}

export default async function DigitalFamilyPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'digitalFamily' })
  const collectionUrl = pageUrl(locale, path)

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${collectionUrl}#products`,
    name: t('productsTitle'),
    description: t('metadataDescription'),
    numberOfItems: digitalFamilyProducts.length,
    itemListElement: digitalFamilyProducts.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: product.name,
        url: product.url,
        image: `https://www.roalla.com${product.image}`,
        description: t(`products.${product.id}.description`),
        applicationCategory: t(`products.${product.id}.category`),
        creator: { '@id': 'https://www.roalla.com/#organization' },
        publisher: { '@id': 'https://www.roalla.com/#organization' },
      },
    })),
  }

  return (
    <>
      <JsonLd data={[
        webPageJsonLd(locale, path, t('metadataTitle'), t('metadataDescription')),
        breadcrumbJsonLd(locale, [
          { name: t('home'), path: '' },
          { name: t('title') },
        ]),
        itemList,
      ]} />
      <DigitalFamily />
    </>
  )
}
