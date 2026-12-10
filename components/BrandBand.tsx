import Image from "next/image";
import Link from "next/link";
import { BIZ } from "@/data/business";

/** The boutique's emblem and promise, with a way to call. Everything here comes from the logo and the phone number. */
export default function BrandBand() {
  return (
    <section aria-labelledby="brand" className="mx-auto max-w-[88rem] px-5 md:px-10 pt-24 md:pt-32">
      <div className="grid md:grid-cols-12 gap-x-12 gap-y-10 items-center">
        <div className="md:col-span-5 justify-self-center">
          <Image src="/brand/william-co-emblem.webp" alt="William & Co. Christmas Boutique emblem: a gold W with a Santa hat, a lit Christmas tree, pine branches, holly and a red bow" width={560} height={560} sizes="(min-width:768px) 28rem, 80vw" className="w-full max-w-[28rem] h-auto rounded-full" />
        </div>
        <div className="md:col-span-7">
          <p className="label text-tan">William &amp; Co. Christmas Boutique · Est. {BIZ.est}</p>
          <h2 id="brand" className="serif text-5xl mt-3 max-w-[16ch]">{BIZ.tagline}.</h2>
          <p className="mt-5 text-lg max-w-[52ch]">Fresh-cut firs, pre-lit artificial trees, wreaths and garland, and big trees for businesses. Choose online, or call and talk it through with us.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={`tel:${BIZ.phoneHref}`} className="btn btn-primary">Call {BIZ.phone}</a>
            <Link href="/shop" className="tap underline underline-offset-[6px] decoration-gold decoration-[3px] font-medium">Browse every tree</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
