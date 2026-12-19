# Website content review — 17 November 2026

The site has a clear trade focus: sofa fabrics, sofa covers, bedding and cushions, supported by private-label manufacturing. The main editorial gap was between the journal's technical-sounding language and the practical decisions a buyer needs to make.

## Implemented

- Rewrote all 12 existing journal posts, preserving every slug and original publication date. Added an explicit revision date.
- Replaced inflated titles and unsupported guarantees about abrasion, spill resistance, acoustics, shedding, laundry performance and environmental practices with specific sample checks and evidence requests.
- Replaced personal bylines and job titles that were not substantiated elsewhere in the repository with the company as organizational author. Removed invented founding motivations and equipment milestones from the history article.
- Added three buyer guides: choosing chenille/Holland/Mosha, measuring sofas for covers, and preparing a private-label manufacturing brief. These lead the homepage journal preview.
- Linked primary or first-party technical references in relevant articles. Sources explain general guidance; they do not certify Emm Emm Velvet products.
- Used existing product illustrations for material-focused guides. Preserved the cream, charcoal and gold journal design.
- Updated article counts automatically, calculated reading time from content, made search ignore surrounding spaces, and added accessible search/filter labels.
- Added paragraph rendering, technical reference links, relevant related-post ranking and a manufacturing enquiry call to action that works across article subjects.
- Updated search metadata, organizational authorship and ISO publication/revision dates. Removed the article schema's reference to a nonexistent logo. Updated both sitemap generators to use revision dates and escaped RSS categories containing ampersands.

## Recommended follow-up outside the journal

1. **Substantiate catalogue claims.** `src/data/categories.ts` still includes statements such as “Zero Shedding Formulation”, “Crib 5 Commercial FR Rating”, “Sound-Dampening Acoustic Quality” and “Grade 4+ Wash Fastness”. Tie these to the exact article, finish and report before treating them as performance promises. The revised journal deliberately avoids asserting those ratings.
2. **Use actual business photography.** Several interior stock images illustrate the site. Manufacturing metadata describes an Unsplash interior as the company's facility. Replace it with an actual facility image or describe the image accurately.
3. **Make product evidence easier to request.** Article-specific technical sheets with composition, usable width, weight, backing, care instructions and applicable test reports would support the buying guides. Actual order minima and lead times should come from the business rather than be invented for the website.
4. **Keep the company history factual.** “Since 1995” stays accurate as time passes; fixed “thirty years” headlines elsewhere will become dated. Add named staff, milestones and certifications only with confirmed details.

Existing changes to contact, enquiry and site configuration files were left intact. This review implements journal improvements in the local repository; it does not publish the website.

## Validation

- TypeScript: `npx tsc --noEmit --incremental false` passed.
- Rendered all 15 article components and the journal index through React's server renderer. Checked unique slugs, retained original publication dates, SEO fields, organizational authorship, ISO revision dates, source links, local illustration paths and the article count.
- Parsed the RSS as XML and checked all 15 items. Checked both generated sitemap output and the application sitemap include the expanded journal with the correct revision date.
- Inspected the journal index and the new sofa-cover measuring article in a local static rendering preview, including the mobile article layout. This preview used existing exported CSS; it does not verify client hydration or interactive search/filter behavior.
- `git diff --check` passed.
- Production build remains unverified: the default build encountered blocked Google Fonts requests; a network-enabled attempt then hit a Turbopack process/port-binding error. A Webpack fallback also failed in the existing Google Font loader. No application font or framework configuration was changed to hide these failures. The existing `out/` directory is not a verified new production export.
