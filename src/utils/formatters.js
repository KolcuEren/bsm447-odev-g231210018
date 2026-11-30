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
