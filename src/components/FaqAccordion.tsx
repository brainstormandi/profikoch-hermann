import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/faqs';

interface FaqAccordionProps {
    items: FaqItem[];
    defaultOpenFirst?: boolean;
}

export const FaqAccordion = ({ items, defaultOpenFirst = true }: FaqAccordionProps) => {
    return (
        <div className="border-y border-primary/15 divide-y divide-primary/15">
            {items.map((faq, i) => (
                <details key={faq.q} open={defaultOpenFirst && i === 0} className="group py-6">
                    <summary className="flex items-start justify-between gap-6 cursor-pointer text-left">
                        <h3 className="text-xl md:text-2xl font-serif text-primary leading-snug group-hover:text-primary-red transition-colors">
                            {faq.q}
                        </h3>
                        <span
                            aria-hidden="true"
                            className="mt-1 flex-shrink-0 text-primary/60 group-hover:text-primary-red transition-colors"
                        >
                            <Plus className="w-5 h-5 transition-transform duration-200 group-open:rotate-45" />
                        </span>
                    </summary>
                    <div className="pt-4 pr-10">
                        <p className="text-primary/80 text-base md:text-lg leading-relaxed max-w-[70ch]">
                            {faq.a}
                        </p>
                    </div>
                </details>
            ))}
        </div>
    );
};
