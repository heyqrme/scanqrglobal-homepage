import React, { useEffect, useMemo, useState } from 'react'
import {
  Globe,
  Compass,
  Check,
  X,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { useGatewayI18n, GATEWAY_LOCALES, type GatewayLocale } from './gatewayI18n'
import { useExitTelemetry, sendCercaHandoffBeacon } from './hooks/useExitTelemetry'
import { StarfieldTunnelTransition } from './components/StarfieldTunnelTransition'

export type RadarHubSlug =
  | 'chiang-mai'
  | 'bogota'
  | 'bangkok'
  | 'tokyo'
  | 'london'
  | 'nashville'

export type DistanceUnit = 'km' | 'mi'

type PinTone = 'pink' | 'fuchsia' | 'purple' | 'amber'

interface RadarPin {
  name: string
  spot: string
  distanceKm: number
  avatar: string
  top: string
  left: string
  tone: PinTone
}

interface RadarHub {
  slug: RadarHubSlug
  flag: string
  badgeCity: string
  shortLabel: string
  area: string
  vibe: string
  statusBadge: string
  defaultUnit: DistanceUnit
  pins: [RadarPin, RadarPin, RadarPin, RadarPin]
}

const PIN_TONE_STYLES: Record<
  PinTone,
  { ring: string; badge: string }
> = {
  pink: {
    ring: 'border-pink-500 shadow-[0_0_18px_rgba(236,72,153,0.55)]',
    badge: 'border-pink-500/40 text-pink-100',
  },
  fuchsia: {
    ring: 'border-fuchsia-400 shadow-[0_0_18px_rgba(232,121,249,0.52)]',
    badge: 'border-fuchsia-500/40 text-fuchsia-100',
  },
  purple: {
    ring: 'border-purple-400 shadow-[0_0_16px_rgba(168,85,247,0.52)]',
    badge: 'border-purple-500/40 text-purple-100',
  },
  amber: {
    ring: 'border-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.52)]',
    badge: 'border-amber-500/40 text-amber-100',
  },
}

const RADAR_HUBS: RadarHub[] = [
  {
    slug: 'chiang-mai',
    flag: '🇹🇭',
    badgeCity: 'CHIANG MAI',
    shortLabel: 'Chiang Mai',
    area: 'Nimman & Old City',
    vibe: 'Nimman Rooftops • Jazz Lounges & Late-Night Cafés',
    statusBadge: '64 Active Nearby',
    defaultUnit: 'km',
    pins: [
      {
        name: 'Ploy',
        spot: 'Nimman',
        distanceKm: 0.3,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Natt',
        spot: 'Old City',
        distanceKm: 0.7,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Mint',
        spot: 'Santitham',
        distanceKm: 0.5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Alex',
        spot: 'Tha Phae',
        distanceKm: 1.1,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
  {
    slug: 'bogota',
    flag: '🇨🇴',
    badgeCity: 'BOGOTÁ',
    shortLabel: 'Bogotá',
    area: 'Zona T & Chapinero',
    vibe: 'High Energy • Afro-House & Speakeasy Lounges',
    statusBadge: '58 Active Nearby',
    defaultUnit: 'km',
    pins: [
      {
        name: 'Sofía',
        spot: 'Zona T',
        distanceKm: 0.3,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Mateo',
        spot: 'Chapinero',
        distanceKm: 0.8,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Camila',
        spot: 'Parque 93',
        distanceKm: 0.5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Diego',
        spot: 'Usaquén',
        distanceKm: 1.2,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
  {
    slug: 'bangkok',
    flag: '🇹🇭',
    badgeCity: 'BANGKOK',
    shortLabel: 'Bangkok',
    area: 'Thonglor & Sukhumvit',
    vibe: 'VIP Sky Bars • Secret Speakeasies & Live Sets',
    statusBadge: '88 Active Nearby',
    defaultUnit: 'km',
    pins: [
      {
        name: 'Kanya',
        spot: 'Thonglor',
        distanceKm: 0.4,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Arm',
        spot: 'Ekkamai',
        distanceKm: 0.8,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Nadia',
        spot: 'Asok',
        distanceKm: 0.6,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Kenji',
        spot: 'Phrom Phong',
        distanceKm: 1.1,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
  {
    slug: 'tokyo',
    flag: '🇯🇵',
    badgeCity: 'TOKYO',
    shortLabel: 'Tokyo',
    area: 'Shibuya & Roppongi',
    vibe: 'Listening Bars • Midnight Lounges & Sky Decks',
    statusBadge: '72 Active Nearby',
    defaultUnit: 'km',
    pins: [
      {
        name: 'Yuki',
        spot: 'Shibuya',
        distanceKm: 0.2,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Haruto',
        spot: 'Roppongi',
        distanceKm: 0.7,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Mei',
        spot: 'Ebisu',
        distanceKm: 0.5,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Sora',
        spot: 'Shinjuku',
        distanceKm: 0.9,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
  {
    slug: 'london',
    flag: '🇬🇧',
    badgeCity: 'LONDON',
    shortLabel: 'London',
    area: 'Soho & Shoreditch',
    vibe: 'Members Lounges • Late Bars & Underground House',
    statusBadge: '51 Active Nearby',
    defaultUnit: 'km',
    pins: [
      {
        name: 'Chloe',
        spot: 'Soho',
        distanceKm: 0.3,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Liam',
        spot: 'Shoreditch',
        distanceKm: 0.8,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Amara',
        spot: 'Mayfair',
        distanceKm: 0.6,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Oliver',
        spot: 'Dalston',
        distanceKm: 1.1,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
  {
    slug: 'nashville',
    flag: '🇺🇸',
    badgeCity: 'NASHVILLE',
    shortLabel: 'Nashville',
    area: 'The Gulch & Broadway',
    vibe: 'Rooftop Lounges • Live Sessions & Cocktail Rooms',
    statusBadge: '46 Active Nearby',
    defaultUnit: 'mi',
    pins: [
      {
        name: 'Sofia',
        spot: 'The Gulch',
        distanceKm: 0.32,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        top: '24%',
        left: '58%',
        tone: 'pink',
      },
      {
        name: 'Julian',
        spot: 'East Nash',
        distanceKm: 0.8,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
        top: '59%',
        left: '14%',
        tone: 'fuchsia',
      },
      {
        name: 'Elena',
        spot: 'Midtown',
        distanceKm: 0.64,
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
        top: '27%',
        left: '16%',
        tone: 'purple',
      },
      {
        name: 'Travis',
        spot: 'Broadway',
        distanceKm: 1.13,
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
        top: '64%',
        left: '60%',
        tone: 'amber',
      },
    ],
  },
]

function isRadarHubSlug(val: string | null | undefined): val is RadarHubSlug {
  return RADAR_HUBS.some((h) => h.slug === val)
}

function getDefaultHubSlug(
  locale: GatewayLocale,
  detectedHubSlug?: string | null,
  detectedCountryCode?: string | null
): RadarHubSlug {
  if (locale === 'th') return 'chiang-mai'
  if (locale === 'es' || locale === 'pt') return 'bogota'
  if (locale === 'ja') return 'tokyo'
  if (locale === 'zh') return 'bangkok'
  if (locale === 'fr' || locale === 'de') return 'london'

  // English locale: respect geo-detected city/country or browser timezone before US fallback
  if (isRadarHubSlug(detectedHubSlug)) return detectedHubSlug
  if (detectedCountryCode === 'TH') return 'chiang-mai'
  if (detectedCountryCode === 'CO' || detectedCountryCode === 'MX' || detectedCountryCode === 'AR') {
    return 'bogota'
  }
  if (detectedCountryCode === 'JP') return 'tokyo'
  if (detectedCountryCode === 'GB') return 'london'
  if (detectedCountryCode === 'US') return 'nashville'

  if (typeof window !== 'undefined') {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone.toLowerCase()
      if (tz.includes('bangkok') || tz.includes('thailand') || tz.includes('chiang')) {
        return 'chiang-mai'
      }
      if (
        tz.includes('bogota') ||
        tz.includes('colombia') ||
        tz.includes('lima') ||
        tz.includes('mexico') ||
        tz.includes('santiago')
      ) {
        return 'bogota'
      }
      if (tz.includes('tokyo') || tz.includes('seoul')) return 'tokyo'
      if (tz.includes('london') || tz.startsWith('europe/')) return 'london'
      if (tz.startsWith('america/')) return 'nashville'

      const navLang = (navigator.language || '').toLowerCase()
      if (navLang === 'en-us') return 'nashville'
      if (navLang === 'en-gb') return 'london'
    } catch {
      // ignore timezone/navigator errors
    }
  }

  return 'chiang-mai'
}

function getDefaultUnitForLocaleAndHub(
  locale: GatewayLocale,
  hub: RadarHub
): DistanceUnit {
  // Non-English metric locales always default to km
  if (locale !== 'en') return 'km'
  if (hub.slug === 'nashville') return 'mi'
  if (hub.slug === 'london') {
    if (typeof navigator !== 'undefined') {
      const navLang = (navigator.language || '').toLowerCase()
      if (navLang.startsWith('en-us') || navLang.startsWith('en-gb')) {
        return 'mi'
      }
    }
    return 'km'
  }
  return hub.defaultUnit
}

function formatDistance(distanceKm: number, unit: DistanceUnit): string {
  if (unit === 'mi') {
    const miles = Math.max(0.1, distanceKm * 0.621371)
    return `${miles.toFixed(1)} mi`
  }
  return `${distanceKm.toFixed(1)} km`
}

function buildCercaUrl(
  path: string,
  params: Record<string, string | undefined> = {},
  ctaSlot?: string
): string {
  const url = new URL(path, 'https://www.qr4luv.com')
  url.searchParams.set('from', 'scanqrglobal')
  url.searchParams.set('utm_source', 'scanqrglobal')
  url.searchParams.set('utm_medium', 'gateway')
  if (ctaSlot) {
    url.searchParams.set('utm_campaign', ctaSlot)
    url.searchParams.set('sqg_cta', ctaSlot)
  }
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, value)
    }
  }
  return url.toString()
}

function ensureContinuityParam(rawUrl: string, ctaSlot?: string): string {
  try {
    const parsed = new URL(rawUrl)
    if (parsed.hostname.endsWith('qr4luv.com')) {
      parsed.searchParams.set('from', 'scanqrglobal')
      if (!parsed.searchParams.get('utm_source')) {
        parsed.searchParams.set('utm_source', 'scanqrglobal')
      }
      if (!parsed.searchParams.get('utm_medium')) {
        parsed.searchParams.set('utm_medium', 'gateway')
      }
      if (ctaSlot) {
        if (!parsed.searchParams.get('utm_campaign')) {
          parsed.searchParams.set('utm_campaign', ctaSlot)
        }
        if (!parsed.searchParams.get('sqg_cta')) {
          parsed.searchParams.set('sqg_cta', ctaSlot)
        }
      }
      return parsed.toString()
    }
  } catch {
    // fallback if relative or malformed
  }
  return rawUrl
}

interface GatewaySurfaceCopy {
  poweredBy: string
  headline: string
  subLine1: string
  subLine2: string
  radarLiveTag: string
  mapLiveNearby: string
  mapTapToOpen: string
  youLabel: string
  enterCerca: string
  cercaDating: string
  seeWhosOut: string
  contestCta: string
  radarLaunchButton: string
  badges: [string, string, string, string]
  footer: string
}

const SURFACE_COPY: Record<GatewayLocale, GatewaySurfaceCopy> = {
  en: {
    poweredBy: 'Powered by Cerca',
    headline: 'THE ROOM IS BLIND UNTIL YOU STEP IN.',
    subLine1: 'FREE LIVE VIDEO • GLOBAL CHAT • UNTOLD PLACES',
    subLine2: 'NO VIP WALLS. NO PAPER TRAILS. JUST CHEMISTRY.',
    radarLiveTag: 'LIVE NEARBY',
    mapLiveNearby: 'Live Nearby • 4 Friends Active',
    mapTapToOpen: 'Tap to Open Map ↗',
    youLabel: 'YOU',
    enterCerca: 'ENTER CERCA',
    cercaDating: 'CERCA DATING',
    seeWhosOut: 'SEE WHO’S OUT TONIGHT',
    contestCta: '🎁 Enter to win prizes — Add friends & get free gear!',
    radarLaunchButton: 'Launch Live Hub Radar',
    badges: [
      'Zero Phone Numbers Shared',
      'Discretion Guaranteed',
      'Live Proximity Radar',
      '10+ Language Real-Time Translation',
    ],
    footer: 'DISCRETION GUARANTEED • 2026 • POWERED BY CERCA',
  },
  es: {
    poweredBy: 'Impulsado por Cerca',
    headline: 'LA SALA ESTÁ CIEGA HASTA QUE ENTRAS.',
    subLine1: 'VIDEO EN VIVO GRATIS • CHAT GLOBAL • LUGARES SECRETOS',
    subLine2: 'SIN MUROS VIP. SIN RASTROS. SOLO QUÍMICA.',
    radarLiveTag: 'EN VIVO CERCA',
    mapLiveNearby: 'En Vivo Cerca • 4 Amigos Activos',
    mapTapToOpen: 'Toca para Abrir el Mapa ↗',
    youLabel: 'TÚ',
    enterCerca: 'ENTRAR A CERCA',
    cercaDating: 'CERCA DATING',
    seeWhosOut: 'MIRA QUIÉN SALIÓ ESTA NOCHE',
    contestCta: '🎁 Entra para ganar premios — ¡Agrega amigos y obtén mercancía gratis!',
    radarLaunchButton: 'Abrir Radar del Hub en Vivo',
    badges: [
      'Cero Números Compartidos',
      'Discreción Garantizada',
      'Radar de Proximidad en Vivo',
      'Traducción en Tiempo Real (10+ Idiomas)',
    ],
    footer: 'DISCRECIÓN GARANTIZADA • 2026 • IMPULSADO POR CERCA',
  },
  th: {
    poweredBy: 'ขับเคลื่อนโดย Cerca',
    headline: 'ค่ำคืนนี้ยังเป็นความลับ จนกว่าคุณจะก้าวเข้ามา',
    subLine1: 'วิดีโอสดฟรี • แชททั่วโลก • สถานที่ลับใกล้คุณ',
    subLine2: 'ไม่ต้องแลกเบอร์ • เป็นส่วนตัว • เชื่อมต่อทันที',
    radarLiveTag: 'สดใกล้คุณ',
    mapLiveNearby: 'ออนไลน์ใกล้คุณ • เพื่อน 4 คน',
    mapTapToOpen: 'แตะเพื่อเปิดแผนที่ ↗',
    youLabel: 'คุณ',
    enterCerca: 'เข้าสู่ CERCA',
    cercaDating: 'CERCA เดทติ้ง',
    seeWhosOut: 'ดูว่าใครออกเที่ยวคืนนี้',
    contestCta: '🎁 ลุ้นรับของรางวัล — เพิ่มเพื่อนและรับเสื้อผ้าฟรี!',
    radarLaunchButton: 'เปิดเรดาร์สดของเมืองนี้',
    badges: [
      'ไม่ต้องเปิดเผยเบอร์โทรศัพท์',
      'รับประกันความเป็นส่วนตัว',
      'เรดาร์ค้นหาคนใกล้เคียงแบบสด',
      'แปลภาษาอัตโนมัติแบบเรียลไทม์ 10+ ภาษา',
    ],
    footer: 'รับประกันความเป็นส่วนตัว • 2026 • ขับเคลื่อนโดย CERCA',
  },
  pt: {
    poweredBy: 'Desenvolvido por Cerca',
    headline: 'A SALA ESTÁ ÀS ESCURAS ATÉ VOCÊ ENTRAR.',
    subLine1: 'VÍDEO AO VIVO GRÁTIS • CHAT GLOBAL • LUGARES SECRETOS',
    subLine2: 'SEM LISTAS VIP. SEM RASTROS. APENAS QUÍMICA.',
    radarLiveTag: 'AO VIVO PERTO',
    mapLiveNearby: 'Ao Vivo Perto • 4 Amigos Ativos',
    mapTapToOpen: 'Toque para Abrir o Mapa ↗',
    youLabel: 'VOCÊ',
    enterCerca: 'ENTRAR NO CERCA',
    cercaDating: 'CERCA DATING',
    seeWhosOut: 'VEJA QUEM SAIU ESTA NOITE',
    contestCta: '🎁 Concorra a prêmios — Adicione amigos e ganhe produtos grátis!',
    radarLaunchButton: 'Abrir Radar Ao Vivo',
    badges: [
      'Zero Números de Telefone',
      'Discrição Garantida',
      'Radar de Proximidade ao Vivo',
      'Tradução em Tempo Real em 10+ Idiomas',
    ],
    footer: 'DISCRIÇÃO GARANTIDA • 2026 • POWERED BY CERCA',
  },
  fr: {
    poweredBy: 'Propulsé par Cerca',
    headline: 'LA PIÈCE EST AVEUGLE JUSQU’À VOTRE ENTRÉE.',
    subLine1: 'VIDÉO EN DIRECT GRATUITE • CHAT GLOBAL • LIEUX SECRETS',
    subLine2: 'PAS DE MURS VIP. AUCUNE TRACE. JUSTE L’ALCHIMIE.',
    radarLiveTag: 'EN DIRECT',
    mapLiveNearby: 'En Direct • 4 Amis Actifs',
    mapTapToOpen: 'Appuyez pour Ouvrir la Carte ↗',
    youLabel: 'VOUS',
    enterCerca: 'ENTRER DANS CERCA',
    cercaDating: 'CERCA DATING',
    seeWhosOut: 'VOIR QUI SORT CE SOIR',
    contestCta: '🎁 Gagnez des cadeaux — Ajoutez des amis et recevez du merch gratuit !',
    radarLaunchButton: 'Lancer le Radar en Direct',
    badges: [
      'Aucun Numéro Partagé',
      'Discrétion Garantie',
      'Radar de Proximité en Direct',
      'Traduction Instantanée en 10+ Langues',
    ],
    footer: 'DISCRÉTION GARANTIE • 2026 • PROPULSÉ PAR CERCA',
  },
  de: {
    poweredBy: 'Powered by Cerca',
    headline: 'DER RAUM IST BLIND, BIS DU IHN BETRITTST.',
    subLine1: 'KOSTENLOSES LIVE-VIDEO • GLOBALER CHAT • GEHEIME ORTE',
    subLine2: 'KEINE VIP-MAUERN. KEINE SPUREN. NUR CHEMIE.',
    radarLiveTag: 'LIVE IN DER NÄHE',
    mapLiveNearby: 'Live in der Nähe • 4 Freunde Aktiv',
    mapTapToOpen: 'Tippen zum Öffnen der Karte ↗',
    youLabel: 'DU',
    enterCerca: 'CERCA BETRETEN',
    cercaDating: 'CERCA DATING',
    seeWhosOut: 'SIEH WER HEUTE NACHT UNTERWEGS IST',
    contestCta: '🎁 Gewinne Preise — Füge Freunde hinzu & sichere dir Gratis-Merch!',
    radarLaunchButton: 'Live-Hub-Radar Starten',
    badges: [
      'Keine Telefonnummern Geteilt',
      'Diskretion Garantiert',
      'Live-Näherungsradar',
      'Echtzeit-Übersetzung in 10+ Sprachen',
    ],
    footer: 'DISKRETION GARANTIERT • 2026 • POWERED BY CERCA',
  },
  ja: {
    poweredBy: 'Powered by Cerca',
    headline: '足を踏み入れるまで、その部屋は見えない。',
    subLine1: '無料ライブビデオ • グローバルチャット • 秘密のスポット',
    subLine2: 'VIPの壁なし。履歴なし。純粋なケミストリーだけ。',
    radarLiveTag: '周辺ライブ',
    mapLiveNearby: '周辺でライブ中 • 4人の友達がアクティブ',
    mapTapToOpen: 'タップしてマップを開く ↗',
    youLabel: 'あなた',
    enterCerca: 'CERCAに入る',
    cercaDating: 'CERCA デーティング',
    seeWhosOut: '今夜誰が出かけているか見る',
    contestCta: '🎁 賞品を当てよう — 友達を追加して限定グッズを無料でゲット！',
    radarLaunchButton: 'ライブハブレーダーを開く',
    badges: [
      '電話番号の共有ゼロ',
      '完全なプライバシー保護',
      'ライブ近接レーダー',
      '10+言語リアルタイム翻訳',
    ],
    footer: 'プライバシー保証 • 2026 • POWERED BY CERCA',
  },
  zh: {
    poweredBy: '由 Cerca 驱动',
    headline: '在你踏入之前，房间一片未知。',
    subLine1: '免费实时视频 • 全球聊天 • 隐秘之地',
    subLine2: '无VIP门槛。无痕迹留存。只有纯粹的默契。',
    radarLiveTag: '附近实时',
    mapLiveNearby: '附近实时 • 4位好友在线',
    mapTapToOpen: '点击打开地图 ↗',
    youLabel: '你',
    enterCerca: '进入 CERCA',
    cercaDating: 'CERCA 约会',
    seeWhosOut: '看看今晚谁在外面',
    contestCta: '🎁 参与赢取大奖 — 添加好友免费领取官方周边！',
    radarLaunchButton: '进入城市实时雷达',
    badges: [
      '零电话号码共享',
      '绝对隐私保障',
      '实时近距雷达',
      '10+种语言实时翻译',
    ],
    footer: '绝对隐私保障 • 2026 • POWERED BY CERCA',
  },
}

export function CercaFriendMapPreview({
  onOpenMap,
  locale = 'en',
  activeHub,
  onSelectHub,
  unit,
  onToggleUnit,
}: {
  onOpenMap: () => void
  locale?: GatewayLocale
  activeHub: RadarHub
  onSelectHub: (slug: RadarHubSlug) => void
  unit: DistanceUnit
  onToggleUnit: () => void
}) {
  const c = SURFACE_COPY[locale] ?? SURFACE_COPY.en

  return (
    <div className="w-full max-w-lg mb-7 rounded-2xl overflow-hidden shadow-[0_0_55px_rgba(236,72,153,0.18),0_0_90px_rgba(168,85,247,0.12)] border border-purple-500/20 bg-[#09090b] transition-all duration-300 hover:border-pink-500/40 hover:shadow-[0_0_70px_rgba(236,72,153,0.26),0_0_95px_rgba(245,158,11,0.12)]">
      {/* Interactive Hub Switcher Pill Row */}
      <div
        className="px-2.5 py-2 bg-[#05050A]/95 border-b border-white/10 flex flex-wrap items-center justify-center gap-1.5"
        role="tablist"
        aria-label="Global radar hubs"
      >
        {RADAR_HUBS.map((hub) => {
          const isActive = hub.slug === activeHub.slug
          return (
            <button
              key={hub.slug}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={(e) => {
                e.stopPropagation()
                onSelectHub(hub.slug)
              }}
              className={`px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider transition-all cursor-pointer flex items-center gap-1 border ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600/45 via-pink-600/45 to-amber-500/35 border-pink-400/60 text-white shadow-[0_0_16px_rgba(236,72,153,0.35)]'
                  : 'bg-[#09090b] border-white/10 text-zinc-400 hover:text-zinc-100 hover:border-purple-400/35 hover:bg-white/[0.04]'
              }`}
            >
              <span aria-hidden="true">{hub.flag}</span>
              <span>{hub.shortLabel}</span>
            </button>
          )
        })}
      </div>

      {/* Interactive Radar Viewport (Clicking opens live map) */}
      <div
        onClick={onOpenMap}
        className="w-full aspect-[16/10] sm:aspect-[16/9] relative group bg-[#05050A] cursor-pointer overflow-hidden"
      >
        {/* SVG Dark Obsidian Map Background & Subtle Grid Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="friendMapGrid" width="46" height="46" patternUnits="userSpaceOnUse">
              <path d="M 46 0 L 0 0 0 46" fill="none" stroke="rgba(255, 255, 255, 0.07)" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#friendMapGrid)" />

          {/* Subtle Map Roads & Transit Routes (Pink, Purple, Amber) */}
          <path
            d="M -30 200 C 110 160, 250 250, 560 170"
            fill="none"
            stroke="rgba(236, 72, 153, 0.18)"
            strokeWidth="2"
          />
          <path
            d="M 150 -20 C 190 120, 170 240, 270 420"
            fill="none"
            stroke="rgba(168, 85, 247, 0.2)"
            strokeWidth="2"
          />
          <path
            d="M 370 -20 C 330 130, 410 230, 470 380"
            fill="none"
            stroke="rgba(245, 158, 11, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Subtle Proximity Range Rings Centered on You */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[30%] aspect-square rounded-full border border-pink-400/15" />
          <div className="absolute w-[60%] aspect-square rounded-full border border-dashed border-purple-400/15" />
          <div className="absolute w-[88%] aspect-square rounded-full border border-amber-400/10" />
        </div>

        {/* Center "YOU" Marker (Warm Amber Glow) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center pointer-events-none">
          <span className="relative flex h-3.5 w-3.5 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-65" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-300 shadow-[0_0_12px_#f59e0b]" />
          </span>
          <span className="text-[7.5px] font-bold tracking-widest text-amber-200 uppercase mt-0.5 bg-[#05050A]/80 px-1.5 py-0.5 rounded border border-amber-400/40">
            {c.youLabel}
          </span>
        </div>

        {/* Dynamic Hub Nearby User Avatar Pins */}
        {activeHub.pins.map((pin, idx) => {
          const toneStyle = PIN_TONE_STYLES[pin.tone]
          const distLabel = formatDistance(pin.distanceKm, unit)
          const avatarSize = idx < 2 ? 'w-10 h-10 sm:w-11 sm:h-11' : 'w-9 h-9 sm:w-10 sm:h-10'

          return (
            <div
              key={`${activeHub.slug}-${pin.name}`}
              style={{ top: pin.top, left: pin.left }}
              className="absolute z-10 group/avatar transition-all duration-300"
            >
              <div className="relative flex items-center gap-1.5 sm:gap-2">
                <div
                  className={`relative ${avatarSize} rounded-full p-0.5 border-2 ${toneStyle.ring} bg-[#09090b] group-hover/avatar:scale-110 transition-transform shrink-0`}
                >
                  <img
                    src={pin.avatar}
                    alt={pin.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#05050A] shadow-[0_0_6px_#34d399]" />
                </div>
                <div
                  className={`bg-[#09090b]/90 border ${toneStyle.badge} rounded-full px-2 py-0.5 text-[8.5px] sm:text-[9px] font-semibold tracking-wide shadow-md backdrop-blur-sm whitespace-nowrap`}
                >
                  <span>{pin.name}</span>
                  <span className="hidden sm:inline text-zinc-400"> · {pin.spot}</span>
                  <span> • {distLabel}</span>
                </div>
              </div>
            </div>
          )
        })}

        {/* Dynamic City Live Beacon Badge */}
        <div className="absolute top-2.5 left-2.5 right-2.5 z-20 flex items-center justify-between gap-2 pointer-events-none">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#05050A]/85 backdrop-blur-md border border-pink-500/30 shadow-[0_4px_25px_rgba(0,0,0,0.8)]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-80" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400 shadow-[0_0_8px_#34d399]" />
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.2em] text-zinc-100 uppercase whitespace-nowrap">
              {activeHub.flag} {activeHub.badgeCity} • {c.radarLiveTag}
            </span>
          </div>

          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full bg-[#09090b]/80 backdrop-blur-md border border-purple-500/20 text-[9px] font-medium tracking-wider text-zinc-300">
            {activeHub.area}
          </span>
        </div>

        {/* Bottom Status Bar with Unit Switcher */}
        <div className="absolute bottom-2.5 inset-x-2.5 z-20 flex items-center justify-between gap-2 px-1 text-[9px] font-mono tracking-widest text-zinc-300 uppercase">
          <span className="flex items-center gap-1.5 bg-[#05050A]/75 px-2 py-0.5 rounded-md backdrop-blur-sm border border-white/10 pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>{c.mapLiveNearby}</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onToggleUnit()
              }}
              aria-label="Toggle distance unit between km and mi"
              className="px-2 py-0.5 rounded-md bg-[#09090b]/90 hover:bg-purple-500/20 border border-amber-400/30 text-amber-200 font-bold tracking-widest uppercase cursor-pointer transition-colors"
            >
              {unit === 'km' ? 'KM' : 'MI'}
            </button>
            <span className="text-zinc-200 group-hover:text-amber-200 transition-colors bg-[#05050A]/75 px-2 py-0.5 rounded-md backdrop-blur-sm border border-pink-500/20 pointer-events-none">
              {c.mapTapToOpen}
            </span>
          </div>
        </div>

        {/* Vignette Edge Shading */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-[#05050A]/40 opacity-70 pointer-events-none" />
      </div>
    </div>
  )
}

export function ScanQRGlobalHomeRoute() {
  const { locale, setLocale, t, detectedHubSlug, detectedCountryCode } = useGatewayI18n()
  const { recordInteraction } = useExitTelemetry()
  const copy = SURFACE_COPY[locale] ?? SURFACE_COPY.en

  // Dynamic Radar Hub & Unit States
  const [manualHubSlug, setManualHubSlug] = useState<RadarHubSlug | null>(null)
  const [manualUnit, setManualUnit] = useState<DistanceUnit | null>(null)

  const resolvedHubSlug = useMemo<RadarHubSlug>(
    () => manualHubSlug ?? getDefaultHubSlug(locale, detectedHubSlug, detectedCountryCode),
    [manualHubSlug, locale, detectedHubSlug, detectedCountryCode]
  )

  const activeHub = useMemo<RadarHub>(
    () => RADAR_HUBS.find((h) => h.slug === resolvedHubSlug) ?? RADAR_HUBS[0],
    [resolvedHubSlug]
  )

  const activeUnit = useMemo<DistanceUnit>(
    () => manualUnit ?? getDefaultUnitForLocaleAndHub(locale, activeHub),
    [manualUnit, locale, activeHub]
  )

  // Interactive Modal States
  const [showRadarModal, setShowRadarModal] = useState(false)
  const [selectedHubIndex, setSelectedHubIndex] = useState(0)
  const [langDropdownOpen, setLangDropdownOpen] = useState(false)

  // Keep modal default hub aligned with active radar hub when opening
  useEffect(() => {
    const idx = RADAR_HUBS.findIndex((h) => h.slug === activeHub.slug)
    if (idx >= 0) setSelectedHubIndex(idx)
  }, [activeHub.slug])

  // ⚡ Cinematic Starfield Space Warp States ⚡
  const [isWarping, setIsWarping] = useState(false)
  const [warpTargetUrl, setWarpTargetUrl] = useState(() => buildCercaUrl('/faces'))
  const [warpDestinationLabel, setWarpDestinationLabel] = useState('ENTERING CERCA SOCIAL')

  const triggerWarpEntrance = (
    targetUrl: string,
    destinationLabel = 'ENTERING CERCA SOCIAL',
    ctaSlot = 'gateway_cta',
    hubSlug = activeHub.slug
  ) => {
    if (isWarping) return
    const finalUrl = ensureContinuityParam(targetUrl, ctaSlot)
    sendCercaHandoffBeacon(ctaSlot, finalUrl, { hub: hubSlug, lang: locale })
    setWarpTargetUrl(finalUrl)
    setWarpDestinationLabel(destinationLabel)
    setIsWarping(true)
  }

  const handleSelectRadarHub = (slug: RadarHubSlug) => {
    setManualHubSlug(slug)
    setManualUnit(null)
    recordInteraction(`switch_radar_hub_${slug}`)
  }

  const handleToggleUnit = () => {
    const nextUnit: DistanceUnit = activeUnit === 'km' ? 'mi' : 'km'
    setManualUnit(nextUnit)
    recordInteraction(`toggle_unit_${nextUnit}`)
  }

  const handleOpenRadar = (hubIdx?: number) => {
    const resolvedIdx =
      typeof hubIdx === 'number'
        ? hubIdx
        : Math.max(
            0,
            RADAR_HUBS.findIndex((h) => h.slug === activeHub.slug)
          )
    setSelectedHubIndex(resolvedIdx)
    setShowRadarModal(true)
    recordInteraction(`open_radar_hub_${RADAR_HUBS[resolvedIdx]?.slug ?? resolvedIdx}`)
  }

  const handleOpenRegistration = () => {
    recordInteraction('enter_cerca')
    triggerWarpEntrance(
      buildCercaUrl('/faces', { concierge: '1', hub: activeHub.slug, lang: locale }, 'enter_cerca'),
      'ENTERING CERCA SOCIAL',
      'enter_cerca',
      activeHub.slug
    )
  }

  const handleOpenDating = () => {
    recordInteraction('enter_cerca_dating')
    triggerWarpEntrance(
      buildCercaUrl('/faces', { dating: '1', hub: activeHub.slug, lang: locale }, 'cerca_dating'),
      'CERCA DATING • VERIFIED ACCESS',
      'cerca_dating',
      activeHub.slug
    )
  }

  const handleMapCardClick = () => {
    recordInteraction(`map_card_teleport_${activeHub.slug}`)
    triggerWarpEntrance(
      buildCercaUrl(
        '/faces',
        {
          market: 'nearby',
          hub: activeHub.slug,
          lang: locale,
        },
        'radar_map'
      ),
      `NEARBY PROXIMITY MAP • ${activeHub.badgeCity}`,
      'radar_map',
      activeHub.slug
    )
  }

  const handleContestClick = () => {
    recordInteraction('contest_cta')
    triggerWarpEntrance(
      buildCercaUrl('/register', { ref: 'contest', hub: activeHub.slug, lang: locale }, 'contest_cta'),
      "WHO'S POPULAR CONTEST",
      'contest_cta',
      activeHub.slug
    )
  }

  const modalHub = RADAR_HUBS[selectedHubIndex] ?? RADAR_HUBS[0]

  return (
    <div className="min-h-screen bg-[#05050A] text-zinc-100 flex flex-col justify-between items-center px-6 py-8 relative overflow-hidden selection:bg-pink-500/30 font-sans">
      {/* Ambient Atmospheric Glow (Obsidian + Purple/Pink/Amber ONLY) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-gradient-to-tr from-purple-600/18 via-pink-600/12 to-amber-500/10 rounded-full blur-[150px] pointer-events-none animate-pulse" />

      {/* Top Header — Minimalist & Weightless */}
      <header className="relative z-50 w-full max-w-4xl flex justify-between items-center">
        <div
          className="cursor-pointer group"
          onClick={() => {
            recordInteraction('header_cerca')
            triggerWarpEntrance(
              buildCercaUrl('/faces', { hub: activeHub.slug, lang: locale }, 'header_logo'),
              'SCANQR GLOBAL • CERCA',
              'header_logo',
              activeHub.slug
            )
          }}
          style={{ textDecoration: 'none' }}
        >
          <h1
            style={{ fontFamily: "'Cinzel', serif" }}
            className="text-xl md:text-2xl tracking-[0.35em] font-bold text-white group-hover:text-pink-400 transition-colors"
          >
            SCANQR GLOBAL
          </h1>
          <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 mt-0.5">
            {copy.poweredBy}
          </p>
        </div>

        {/* Working Language Selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setLangDropdownOpen(!langDropdownOpen)}
            aria-expanded={langDropdownOpen}
            className="flex items-center space-x-1.5 text-xs text-zinc-300 hover:text-white transition-colors cursor-pointer bg-[#09090b]/85 border border-purple-500/25 hover:border-pink-400/45 px-3 py-1.5 rounded-full"
          >
            <Globe className="w-3.5 h-3.5 text-pink-400" />
            <span className="tracking-widest uppercase font-medium">
              {GATEWAY_LOCALES.find((l) => l.code === locale)?.label ?? locale.toUpperCase()} ▾
            </span>
          </button>

          {langDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setLangDropdownOpen(false)}
              />
              <div className="absolute top-full right-0 mt-2 bg-[#09090b] border border-pink-500/30 rounded-xl p-1.5 z-50 min-w-[160px] shadow-2xl">
                {GATEWAY_LOCALES.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => {
                      setLocale(l.code)
                      setManualHubSlug(null)
                      setManualUnit(null)
                      setLangDropdownOpen(false)
                      recordInteraction(`switch_locale_${l.code}`)
                    }}
                    className={`w-full px-3 py-2 text-left text-xs rounded-lg flex items-center justify-between cursor-pointer transition-colors ${
                      locale === l.code
                        ? 'bg-pink-500/20 text-white font-bold'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{l.label}</span>
                    {locale === l.code && <Check size={12} className="text-amber-300" />}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </header>

      {/* Center Stage — Pure Vertical Typography + Interactive Radar + Clear CTA Hierarchy */}
      <main className="relative z-10 flex flex-col items-center text-center max-w-3xl my-auto py-4">
        {/* Immersive Cinematic Headline */}
        <h2
          style={{ fontFamily: "'Cinzel', serif" }}
          className="text-3xl md:text-5xl font-normal tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-amber-200 leading-tight mb-5"
        >
          {copy.headline}
        </h2>

        {/* Vertical Label Stack */}
        <div className="space-y-2 text-xs md:text-sm uppercase tracking-[0.3em] text-zinc-400 font-light mb-7">
          <p className="text-zinc-200 font-medium tracking-[0.35em]">
            {copy.subLine1}
          </p>
          <p className="text-zinc-500 tracking-[0.3em]">
            {copy.subLine2}
          </p>
        </div>

        {/* Dynamic Locale/City-Aware Cerca Radar Preview */}
        <CercaFriendMapPreview
          onOpenMap={handleMapCardClick}
          locale={locale}
          activeHub={activeHub}
          onSelectHub={handleSelectRadarHub}
          unit={activeUnit}
          onToggleUnit={handleToggleUnit}
        />

        {/* Dominant Primary CTA — ENTER CERCA */}
        <div className="w-full max-w-md flex flex-col items-center">
          <button
            type="button"
            onClick={handleOpenRegistration}
            className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 hover:from-purple-500 hover:via-pink-500 hover:to-amber-400 text-white font-bold py-4 px-8 rounded-full border border-amber-200/30 shadow-[0_0_38px_rgba(236,72,153,0.48),0_0_70px_rgba(168,85,247,0.3)] hover:shadow-[0_0_48px_rgba(236,72,153,0.62),0_0_82px_rgba(245,158,11,0.32)] hover:scale-[1.02] active:scale-[0.99] transition-all flex items-center justify-center gap-2.5 text-sm tracking-[0.26em] uppercase cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
            <span>{copy.enterCerca}</span>
            <ChevronRight className="w-4 h-4 text-amber-100 shrink-0" />
          </button>

          {/* Subordinate Secondary & Tertiary Actions */}
          <div className="mt-3.5 w-full flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleOpenDating}
              className="w-full sm:w-auto flex-1 bg-[#09090b]/85 hover:bg-[#130b18] border border-pink-500/25 hover:border-pink-400/50 text-zinc-200 hover:text-white font-medium py-2.5 px-5 rounded-full backdrop-blur-md transition-all flex items-center justify-center gap-2 text-[11px] tracking-[0.22em] uppercase cursor-pointer"
            >
              <span className="text-pink-400">♥</span>
              <span>{copy.cercaDating}</span>
            </button>

            <button
              type="button"
              onClick={() => handleOpenRadar()}
              className="w-full sm:w-auto flex-1 bg-[#09090b]/60 hover:bg-[#120d16] border border-purple-500/20 hover:border-amber-400/40 text-zinc-300 hover:text-amber-200 font-medium py-2.5 px-5 rounded-full backdrop-blur-md transition-all flex items-center justify-center gap-2 text-[11px] tracking-[0.2em] uppercase cursor-pointer"
            >
              <Compass
                className="w-3.5 h-3.5 text-amber-400 animate-spin shrink-0"
                style={{ animationDuration: '12s' }}
              />
              <span>{copy.seeWhosOut}</span>
            </button>
          </div>
        </div>

        {/* Contest Link */}
        <button
          type="button"
          onClick={handleContestClick}
          className="mt-4 text-xs font-semibold tracking-wide text-pink-300/90 hover:text-amber-200 transition-colors bg-transparent border-none cursor-pointer"
        >
          {copy.contestCta}
        </button>

        {/* Minimal Discretion Badges */}
        <div className="flex flex-wrap justify-center items-center gap-2 max-w-lg mt-6">
          {copy.badges.map((text, idx) => (
            <span
              key={idx}
              className="text-[10px] tracking-wider uppercase text-zinc-400 px-3 py-1 rounded-full border border-purple-500/15 bg-[#09090b]/80"
            >
              {text}
            </span>
          ))}
        </div>
      </main>

      {/* Subtle Bottom Discretion Footer */}
      <footer className="relative z-10 text-center text-[9px] tracking-[0.35em] text-zinc-600 uppercase pt-6">
        {copy.footer}
      </footer>

      {/* Interactive Radar Scanner Modal */}
      {showRadarModal && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            backgroundColor: 'rgba(5, 5, 10, 0.92)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setShowRadarModal(false)}
        >
          <div
            style={{
              backgroundColor: '#09090b',
              border: '1px solid rgba(236, 72, 153, 0.35)',
              borderRadius: '22px',
              maxWidth: '560px',
              width: '100%',
              padding: '28px',
              position: 'relative',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.9), 0 0 42px rgba(168, 85, 247, 0.22)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setShowRadarModal(false)}
              aria-label="Close"
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={18} />
            </button>

            {/* Header */}
            <div style={{ marginBottom: '18px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: 'rgba(236, 72, 153, 0.12)',
                  border: '1px solid rgba(236, 72, 153, 0.35)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  fontSize: '11px',
                  fontWeight: 800,
                  color: '#f472b6',
                  marginBottom: '10px',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#f59e0b',
                  }}
                />
                <span>● Radar Active Feed</span>
              </div>
              <h3 style={{ fontSize: '22px', fontWeight: 900, margin: '0 0 6px', color: '#fff' }}>
                {t.modals.radarTitle}
              </h3>
              <p style={{ margin: 0, fontSize: '13px', color: '#a1a1aa' }}>
                {t.modals.radarSubtitle}
              </p>
            </div>

            {/* City Selector Tabs */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '8px',
                marginBottom: '20px',
              }}
            >
              {RADAR_HUBS.map((hub, idx) => (
                <button
                  key={hub.slug}
                  type="button"
                  onClick={() => {
                    setSelectedHubIndex(idx)
                    setManualHubSlug(hub.slug)
                    setManualUnit(null)
                  }}
                  style={{
                    backgroundColor:
                      selectedHubIndex === idx
                        ? 'rgba(236, 72, 153, 0.2)'
                        : 'rgba(255, 255, 255, 0.03)',
                    border:
                      selectedHubIndex === idx
                        ? '1px solid rgba(236, 72, 153, 0.7)'
                        : '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '10px',
                    padding: '8px 4px',
                    color: selectedHubIndex === idx ? '#fff' : '#a1a1aa',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    textAlign: 'center',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div>{hub.flag}</div>
                  <div style={{ marginTop: '3px' }}>{hub.shortLabel}</div>
                </button>
              ))}
            </div>

            {/* Simulated Live Radar Scanner Display */}
            <div
              style={{
                backgroundColor: 'rgba(5, 5, 10, 0.92)',
                border: '1px solid rgba(168, 85, 247, 0.28)',
                borderRadius: '16px',
                padding: '24px',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                marginBottom: '18px',
              }}
            >
              <div
                style={{
                  width: '148px',
                  height: '148px',
                  borderRadius: '50%',
                  border: '1px dashed rgba(236, 72, 153, 0.4)',
                  margin: '0 auto',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <div
                  style={{
                    width: '84px',
                    height: '84px',
                    borderRadius: '50%',
                    border: '1px solid rgba(168, 85, 247, 0.45)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #ec4899 0%, #f59e0b 100%)',
                      boxShadow: '0 0 18px rgba(236, 72, 153, 0.85)',
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  marginTop: '14px',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#f472b6',
                }}
              >
                {modalHub.flag} {modalHub.badgeCity} • {modalHub.statusBadge}
              </div>
              <div style={{ fontSize: '11.5px', color: '#a1a1aa', marginTop: '3px' }}>
                {modalHub.area} — {modalHub.vibe}
              </div>
            </div>

            {/* Launch into Cerca Button with Starfield Space Warp */}
            <button
              type="button"
              onClick={() => {
                setShowRadarModal(false)
                triggerWarpEntrance(
                  buildCercaUrl(
                    '/faces',
                    {
                      hub: modalHub.slug,
                      lang: locale,
                    },
                    'radar_modal_launch'
                  ),
                  `LAUNCHING ${modalHub.badgeCity}`,
                  'radar_modal_launch',
                  modalHub.slug
                )
              }}
              style={{
                background: 'linear-gradient(135deg, #9333ea 0%, #db2777 52%, #f59e0b 100%)',
                color: '#ffffff',
                borderRadius: '12px',
                padding: '13px 20px',
                fontSize: '14px',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 8px 26px rgba(236, 72, 153, 0.4)',
                border: '1px solid rgba(253, 230, 138, 0.25)',
                cursor: 'pointer',
                width: '100%',
                boxSizing: 'border-box',
              }}
            >
              <span>{copy.radarLaunchButton}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* ⚡ CINEMATIC FULL-SCREEN STARFIELD TUNNEL TRANSITION ("LOVE", "CLUBS", "LIVE CHAT") ⚡ */}
      <StarfieldTunnelTransition
        active={isWarping}
        targetUrl={warpTargetUrl}
        locale={locale}
        destinationLabel={warpDestinationLabel}
        onComplete={() => setIsWarping(false)}
      />
    </div>
  )
}

export default ScanQRGlobalHomeRoute
