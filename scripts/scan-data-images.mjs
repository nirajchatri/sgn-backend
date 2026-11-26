import { loadEnv, getPool } from '../server/db.ts';

await (async () => {
  loadEnv();
  const pool = await getPool();
  const checks = [
    ['HeroSlides', `SELECT COUNT(*) AS c FROM dbo.WebsiteHeroSlides WHERE ImageUrl LIKE 'data:image%'`],
    ['Blog', `SELECT COUNT(*) AS c FROM dbo.WebsiteBlogPosts WHERE CoverImage LIKE 'data:image%' OR AuthorAvatar LIKE 'data:image%'`],
    ['Alumni', `SELECT COUNT(*) AS c FROM dbo.WebsiteAlumni WHERE PhotoUrl LIKE 'data:image%'`],
    ['Pages', `SELECT COUNT(*) AS c FROM dbo.WebsitePages WHERE SectionsJson LIKE '%data:image%'`],
    ['About', `SELECT COUNT(*) AS c FROM dbo.WebsiteAbout WHERE PayloadJson LIKE '%data:image%'`],
    ['Home', `SELECT COUNT(*) AS c FROM dbo.WebsiteHomeSections WHERE PayloadJson LIKE '%data:image%'`],
    ['SchoolInfo', `SELECT COUNT(*) AS c FROM dbo.WebsiteSchoolInfo WHERE PayloadJson LIKE '%data:image%'`],
    ['Gallery', `SELECT COUNT(*) AS c FROM dbo.WebsiteGallery WHERE PayloadJson LIKE '%data:image%'`],
    ['VirtualTour', `SELECT COUNT(*) AS c FROM dbo.WebsiteVirtualTour WHERE PayloadJson LIKE '%data:image%'`],
    ['SchoolNews', `SELECT COUNT(*) AS c FROM dbo.WebsiteSchoolNews WHERE PayloadJson LIKE '%data:image%'`],
    ['SchoolMagazine', `SELECT COUNT(*) AS c FROM dbo.WebsiteSchoolMagazine WHERE PayloadJson LIKE '%data:image%'`],
    ['Admissions', `SELECT COUNT(*) AS c FROM dbo.WebsiteAdmissions WHERE PayloadJson LIKE '%data:image%'`],
    ['Contact', `SELECT COUNT(*) AS c FROM dbo.WebsiteContact WHERE PayloadJson LIKE '%data:image%'`],
    ['Holidays', `SELECT COUNT(*) AS c FROM dbo.WebsiteHolidays WHERE PayloadJson LIKE '%data:image%'`],
    ['HolidayHomework', `SELECT COUNT(*) AS c FROM dbo.WebsiteHolidayHomework WHERE PayloadJson LIKE '%data:image%'`],
  ];
  for (const [name, q] of checks) {
    try {
      const r = await pool.request().query(q);
      console.log(`${name}: ${r.recordset[0].c}`);
    } catch (e) {
      console.log(`${name}: ERR ${e instanceof Error ? e.message : e}`);
    }
  }
  process.exit(0);
})();
