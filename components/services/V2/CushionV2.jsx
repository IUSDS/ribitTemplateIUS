import Image from "next/image";

export default function CushionV2({ cushion }) {
  return (
    <section className="bg-white pb-16 pt-8 sm:pb-20 sm:pt-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
            <div className="p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-[#0B204F]">
                {cushion?.heading}
              </h3>
              {cushion?.body ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cushion.body}
                </p>
              ) : null}
            </div>
            <div className="relative aspect-[16/10] w-full bg-slate-50">
              <Image
                src={cushion?.mainImg}
                alt={cushion?.heading || "Cushion options"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>
          </article>

          <article className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
            <div className="p-6 sm:p-7">
              <h3 className="text-xl font-semibold text-[#0B204F]">
                {cushion?.floorHeading}
              </h3>
              {cushion?.floorBody ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {cushion.floorBody}
                </p>
              ) : null}
            </div>
            <div className="relative aspect-[16/10] w-full bg-slate-50">
              <Image
                src={cushion?.floorImg}
                alt={cushion?.floorHeading || "Floor options"}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-4"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
