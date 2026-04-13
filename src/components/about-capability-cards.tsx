type CapabilityItem = {
  title: string;
  description: string;
};

type AboutCapabilityCardsProps = {
  items: readonly CapabilityItem[];
};

export function AboutCapabilityCards({
  items,
}: AboutCapabilityCardsProps) {
  return (
    <div className="flex flex-col gap-3 xl:pt-16">
      {items.map((item, index) => (
        <article
          key={item.title}
          className="ui-card"
        >
          <div className="flex items-center gap-3">
            <span className="meta-label meta-label-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="font-heading-cjk text-[1.05rem] font-medium leading-snug">
              {item.title}
            </h3>
          </div>
          <p className="body-copy mt-3 xl:max-w-[28ch]">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}
