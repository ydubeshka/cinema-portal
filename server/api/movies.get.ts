import { desc, sql } from 'drizzle-orm';

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const { defaultLimit, maxLimit } = config.pagination;

  const query = getQuery(event);
  const requsestedLimit = Number(query.limit) || defaultLimit;
  const limit = Math.min(requsestedLimit, maxLimit);
  const page = Math.max(1, Number(query.page) || 1);
  const offset = (page - 1) * limit;

  try {
    const [data, countResult] = await Promise.all([
      db
        .select()
        .from(tables.movies)
        .limit(limit)
        .offset(offset)
        .orderBy(desc(tables.movies.createdAt)),
      db.select({ count: sql<number>`count(*)` }).from(tables.movies),
    ]);
    return {
      data,
      meta: {
        totalCount: Number(countResult[0].count),
        page,
        limit,
        totalPages: Math.ceil(Number(countResult[0].count) / limit),
      },
    };
  } catch (e) {
    throw createError({
      statusCode: 500,
      statusMessage: `${e}`,
    });
  }
});
