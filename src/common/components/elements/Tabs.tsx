import { KeyboardEvent, ReactNode, useId, useRef } from 'react';

interface TabProps {
  label: ReactNode;
  children: ReactNode;
}

export const Tabs = ({
  tabs,
  active,
  onSelect,
}: {
  tabs: TabProps[];
  active: number;
  onSelect: (index: number) => void;
}) => {
  const id = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const navigate = (event: KeyboardEvent, index: number) => {
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % tabs.length,
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(event.key in targets)) return;
    event.preventDefault();
    onSelect(targets[event.key]);
    buttons.current[targets[event.key]]?.focus();
  };
  return (
    <div className='profile-tabs'>
      <div role='tablist' aria-label='About Swanand' className='filter-options'>
        {tabs.map((tab, i) => (
          <button
            key={i}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            role='tab'
            type='button'
            id={`${id}-tab-${i}`}
            aria-controls={`${id}-panel-${i}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => onSelect(i)}
            onKeyDown={(e) => navigate(e, i)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <section
          key={i}
          role='tabpanel'
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={active !== i}
          tabIndex={0}
        >
          {active === i && tab.children}
        </section>
      ))}
    </div>
  );
};
