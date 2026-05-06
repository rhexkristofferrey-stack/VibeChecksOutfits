import { Region, OutfitItem, Country } from '../types';

const AFFILIATE_ID = 'AURAMETRIC_DEV';

export function getDynamicLink(itemName: string, country: string, aesthetic?: string): string {
  const query = aesthetic ? `${itemName} ${aesthetic}` : itemName;
  const encodedName = encodeURIComponent(query);
  
  switch (country) {
    case 'Philippines':
      return `https://www.zalora.com.ph/search?q=${encodedName}&aff_id=${AFFILIATE_ID}`;
    case 'Japan':
      return `https://www.amazon.co.jp/s?k=${encodedName}`;
    case 'USA':
      return `https://www.amazon.com/s?k=${encodedName}`;
    case 'United Kingdom':
      return `https://www.asos.com/gb/search/?q=${encodedName}`;
    case 'France':
      return `https://www.asos.com/fr/search/?q=${encodedName}`;
    case 'Germany':
      return `https://www.asos.com/de/search/?q=${encodedName}`;
    case 'Italy':
      return `https://www.asos.com/it/search/?q=${encodedName}`;
    case 'Dubai':
      return `https://www.amazon.ae/s?k=${encodedName}`;
    case 'Australia':
      return `https://www.asos.com/au/search/?q=${encodedName}`;
    case 'Brazil':
      return `https://www.amazon.com.br/s?k=${encodedName}`;
    case 'Singapore':
      return `https://www.amazon.sg/s?k=${encodedName}`;
    case 'South Korea':
      return `https://www.amazon.com/s?k=${encodedName}`; // Amazon Global for SK
    default:
      return `https://www.asos.com/search/?q=${encodedName}`;
  }
}

export function linkGenerator(item: OutfitItem, region: Region): string {
  const { affiliateLinks } = item;
  
  switch (region) {
    case 'SEA':
      return affiliateLinks.Zalora || affiliateLinks.Lazada || affiliateLinks.Farfetch || '#';
    case 'MENA':
      return affiliateLinks.Ounass || affiliateLinks.Namshi || affiliateLinks.Farfetch || '#';
    case 'GLOBAL':
    case 'EUROPE':
    case 'ASIA':
    default:
      return affiliateLinks.Farfetch || affiliateLinks.ASOS || affiliateLinks.Amazon || '#';
  }
}

export function formatCurrency(amount: number, currency: string): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  
  return formatter.format(amount);
}

export function getCurrencySymbol(country: Country): string {
  const symbols: Record<string, string> = {
    'Philippines': '₱ PHP',
    'USA': '$ USD',
    'France': '€ EUR',
    'Italy': '€ EUR',
    'Germany': '€ EUR',
    'Japan': '¥ JPY',
    'Dubai': 'AED',
    'United Kingdom': '£ GBP',
    'Singapore': 'S$ SGD',
    'Australia': '$ AUD',
    'South Korea': '₩ KRW',
    'Brazil': 'R$ BRL'
  };
  return symbols[country] || '$ USD';
}

export function getRegionByCountry(country: string): Region {
  const map: Record<string, Region> = {
    'Philippines': 'SEA',
    'Singapore': 'SEA',
    'Dubai': 'MENA',
    'France': 'EUROPE',
    'Italy': 'EUROPE',
    'Germany': 'EUROPE',
    'United Kingdom': 'EUROPE',
    'Japan': 'ASIA',
    'South Korea': 'ASIA',
    'Brazil': 'LATAM',
    'Australia': 'GLOBAL',
    'USA': 'GLOBAL'
  };
  return map[country] || 'GLOBAL';
}

export function getCurrencyByCountry(country: string): string {
  const map: Record<string, string> = {
    'Philippines': 'PHP',
    'France': 'EUR',
    'Italy': 'EUR',
    'Germany': 'EUR',
    'Japan': 'JPY',
    'Dubai': 'AED',
    'United Kingdom': 'GBP',
    'South Korea': 'KRW',
    'Brazil': 'BRL',
    'Australia': 'AUD',
    'Singapore': 'SGD',
    'USA': 'USD'
  };
  return map[country] || 'USD';
}
