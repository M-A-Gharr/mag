import { useTranslation } from 'react-i18next';
import { caseStudyLang } from '@/content/caseStudies';
import { serviceScopes } from '@/content/serviceScopes';
import type { Service } from '@/content/services';

export default function ServiceScope({ serviceKey }: { serviceKey?: Service['key'] }) {
  const { i18n } = useTranslation();
  const copy = serviceScopes[caseStudyLang(i18n.language)];
  const items = copy.items.filter((item) => !serviceKey || item.keys.includes(serviceKey));
  return <section className="mt-12 rounded-2xl border border-border bg-secondary/10 p-6 md:p-8">
    <h2 className="text-2xl font-semibold">{copy.title}</h2>
    <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">{copy.intro}</p>
    <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {items.map((item) => <div key={item.title} className="border-s-2 border-[#483dfb]/40 ps-4"><dt className="font-semibold">{item.title}</dt><dd className="mt-2 leading-relaxed text-muted-foreground">{item.text}</dd></div>)}
    </dl>
    <p className="mt-6 border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground">{copy.note}</p>
  </section>;
}
