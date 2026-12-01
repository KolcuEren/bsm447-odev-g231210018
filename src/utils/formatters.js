// created_at ISO tarihinden "x saat önce" veya "x gün önce" metni üretir
export function formatRelativeTime(dateString) {
  if (!dateString) {
    return '';
  }

  const createdDate = new Date(dateString);
  const diffMs = Date.now() - createdDate.getTime();

  if (Number.isNaN(diffMs) || diffMs < 0) {
    return '';
  }

  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) {
    return 'Az önce';
  }

  if (diffHours < 24) {
    return `${diffHours} saat önce`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} gün önce`;
}

// Puanı 500 ve üzeri olan haberler "Popüler" kabul edilir (K28 beklentisi)
export function isPopularStory(points) {
  return Number(points) >= 500;
}

// created_at ISO tarihini "GG.AA.YYYY SS:DD" biçimine çevirir
export function formatDate(dateString) {
  if (!dateString) {
    return 'Bilinmiyor';
  }

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return 'Bilinmiyor';
  }

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  return `${day}.${month}.${year} ${hours}:${minutes}`;
}
