/**
 * Получает правильный путь к изображению с учётом base URL
 * @param {string} path - путь к изображению (например, '/images/img/banner.png')
 * @returns {string} - путь с учётом base URL
 */
export function getImagePath(path) {
  const base = import.meta.env.BASE_URL;
  // Убираем начальный слэш из path
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  // Убеждаемся, что base заканчивается на слэш
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${cleanPath}`;
}

