/**
 * Search food via Open Food Facts (free, no API key needed).
 * Returns an array of food objects ready to log.
 */
export async function searchFood(query) {
  if (!query.trim()) return [];

  const url =
    `https://world.openfoodfacts.org/cgi/search.pl?` +
    `search_terms=${encodeURIComponent(query)}&search_simple=1&action=process` +
    `&json=1&page_size=20` +
    `&fields=id,product_name,nutriments,serving_size,serving_quantity,image_small_url`;

  const res  = await fetch(url);
  const data = await res.json();

  return (data.products || [])
    .filter((p) => p.product_name && p.nutriments?.['energy-kcal_100g'])
    .map((p) => {
      const per100 = p.nutriments;
      const qty    = parseFloat(p.serving_quantity) || 100;
      const ratio  = qty / 100;
      return {
        id:          p.id || crypto.randomUUID(),
        name:        p.product_name,
        kcal:        Math.round((per100['energy-kcal_100g'] || 0) * ratio),
        protein:     Math.round((per100['proteins_100g']     || 0) * ratio),
        carbs:       Math.round((per100['carbohydrates_100g']|| 0) * ratio),
        fat:         Math.round((per100['fat_100g']          || 0) * ratio),
        servingSize: p.serving_size || `${qty}g`,
        imageUrl:    p.image_small_url || null,
        source:      'search',
      };
    })
    .filter((p) => p.kcal > 0)
    .slice(0, 15);
}
