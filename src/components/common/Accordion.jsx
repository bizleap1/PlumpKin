import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function Accordion({ items = [], allowMultiple = false, defaultOpenId = null }) {
  const [openIds, setOpenIds] = useState(defaultOpenId ? [defaultOpenId] : []);

  const toggle = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (isOpen) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <div className="divide-y divide-warm-cocoa/15 border-y border-warm-cocoa/15">
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="py-4">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${item.id}`}
              className="flex w-full items-center justify-between gap-4 text-left font-display text-lg font-semibold text-warm-cocoa hover:text-natural-green transition-colors"
            >
              <span>{item.title}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-warm-cocoa transition-transform duration-brand ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <div
              id={`accordion-panel-${item.id}`}
              className={`grid transition-all duration-brand ${
                isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden font-sans text-[15px] leading-relaxed text-warm-cocoa/85">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
