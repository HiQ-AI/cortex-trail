import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// /llms.txt — a curated, LLM-friendly map of the site (https://llmstxt.org).
// Helps AI crawlers and assistants understand what HiQ Cortex is and where the
// authoritative pages live, in Markdown they can read directly.

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://cortex.hiq.earth')).toString().replace(/\/$/, '');
  const u = (path: string) => `${base}${path}`;

  const pair = (path: string, en: string, zh: string) =>
    `[${en}](${u(path)}) / [${zh}](${u(`/zh${path}`)})`;
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
  );
  const blogLines = posts.map(
    (p) => `- ${p.data.publishDate.toISOString().slice(0, 10)} [${p.data.title}](${u(`/blog/${p.id}/`)})`,
  );

  const body = `# HiQ Cortex

> HiQ Cortex is a life cycle assessment (LCA) workbench by HiQ-AI. Compare background data in Chat, check reports with a digital expert, or connect existing tools through a CLI or an authorized API.

[English](${u('/')}) / [中文](${u('/zh')})

## Product
- ${pair('/product/chat', 'Cortex Chat', 'Cortex Chat 中文介绍')}: Compare candidate datasets by source, version, system model, geography and unit. A search may find no suitable match. Resume conversations by project.
- [International Chat](${u('/chat')}) / [国内 Chat](https://cortex.hiqlcd.com/chat): Sign in to start a conversation. Changing language does not change the licensing region.
- ${pair('/product/experts', 'Digital Experts', '数字专家')}: The [expert directory](${u('/chat?view=experts')}) reflects personal and organization permissions. [Elena Shen / 沈清言](${u('/chat?expert=shenqingyan')}) reviews reports for authorized users. Snail / 小蜗牛, the LCA data and BOM expert, is coming soon.
- ${pair('/docs', 'CLI & Integrations', 'CLI 与集成')}: Choose a command-line tool by task or check API access.
- ${pair('/pricing', 'Pricing', '定价')}: International prices. Free €0 (10 tasks per week, at most one with files), Pro €99/month or €899/year, Plus €299/month or €2,699/year. Check expert access, API permissions and commercial data licenses separately.

## CLI & Integrations
- ${pair('/docs#environmental-data', 'environmental-data', '背景数据检索')}: Sign in and select an organization to query background data under its permissions.
- ${pair('/docs#epd-data', 'epd-data', '已发布声明检索')}: Search published environmental product declarations (EPDs) without signing in. Some operations require authentication.
- ${pair('/docs#cortex-epd', 'cortex-epd', '本地 EPD 审核')}: Organize a local dossier, evidence, findings and reviewer decisions. Mod 101 output requires an authorized DOCX template.
- ${pair('/docs#api', 'API access', '接口权限')}: Use the interfaces, keys and gateway permissions enabled for your integration.

## Use cases and methods
- ${pair('/solutions/epd-audit', 'EPD review', 'EPD 审核与复核')}: Compare declared units, module boundaries and figures with supporting documents under the applicable product category rules. Recheck corrections. Web EPD review offers a Word review report and an Excel issues list.
- ${pair('/solutions/product-carbon-footprint', 'PCF report checks', '产品碳足迹报告核对')}: Select background data in Chat. Use a modeling engine for calculations. Ask Elena to check the boundary, inventory and emissions breakdown in an ISO 14067 report.
- ${pair('/solutions/bom-matching', 'BOM data comparison', 'BOM 候选数据比较')}: Compare units, regions and production routes for one bill of materials row before choosing a proxy.
- ${pair('/solutions/lca-dataset-authoring', 'Dataset preparation', '数据集准备')}: Record source, version, system model and proxy differences before editing a dataset in your own tool.
- ${pair('/solutions/ilcd-validation', 'ILCD format and meaning', 'ILCD 格式与语义')}: Check units and sources separately from schema validation and conversion in dedicated tools.

## Guides
- ${pair('/guides', 'Chat guides', 'Chat 指南')}
- ${pair('/skills', 'Task index', '任务索引')}
- ${pair('/guides/getting-started', 'Getting started', '首次查询')}
- ${pair('/guides/profile-preferences', 'Profile and preferences', '资料与偏好')}
- ${pair('/guides/search-results', 'Reading search results', '解读检索结果')}
- ${pair('/guides/database-licensing', 'Data licenses', '数据许可')}: Each site lists the same 19 sources (8 commercial, 11 public). A catalog listing does not imply access to restricted values or export rights.
- ${pair('/guides/sessions-sharing', 'Projects and sharing', '项目与分享')}: Share expiring conversation snapshots and revoke links. Sharing does not transfer licenses.

## Reference
- ${pair('/standards', 'Standards', '标准')}: The verifier determines applicable rules, materiality and conclusions. Report checks do not constitute certification or filing.
- ${pair('/security', 'Security', '安全')}: Web sessions and uploads involve server processing. Local EPD originals stay on the device, but models may process excerpts or pages.
- ${pair('/about', 'About HiQ-AI', '关于 HiQ-AI')}

## Archive / 存量客户
- ${pair('/product/cowork', 'Cortex Cowork archive', 'Cortex Cowork 归档')}: Sales ended in September 2026. Desktop development, acceptance testing, packaging and releases paused on 2026-12-21.
- ${pair('/guides/cowork/', 'Archived guides', '存量版本指南')}

## Blog / 博客
${pair('/blog', 'English index', '中文索引')}

Historical publications reflect their publication dates. For current availability and pricing, use the product and pricing pages above. 博客文章保留发布时的内容，现行功能与价格请查阅产品和定价页。

${blogLines.join('\n')}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
