import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Divider from "@/components/Divider";
import Todo from "@/components/Todo";
import { BIZ } from "@/data/business";

export const metadata: Metadata = {
  title: "About William & Co. Christmas Boutique",
  description: "William & Co. Christmas Boutique, established 2026. The magic of Christmas, beautifully curated: fresh-cut trees, pre-lit artificial trees, wreaths, garland and trees for businesses.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <section className="mx-auto max-w-[88rem] px-5 md:px-10 pt-14 md:pt-20">
      <div className="grid md:grid-cols-12 gap-x-12 gap-y-10 items-center">
        <div className="md:col-span-7">
          <h1 className="serif text-7xl">{BIZ.tagline}.</h1>
          <p className="mt-6 text-lg max-w-[54ch]">William &amp; Co. Christmas Boutique was established in {BIZ.est}. We sell fresh-cut Christmas trees, pre-lit artificial trees, wreaths and garland, and big trees for businesses.</p>
          <p className="mt-4 text-lg max-w-[54ch]">Not sure which tree is right for your room? Call us and we will help you choose.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a href={`tel:${BIZ.phoneHref}`} className="btn btn-primary">Call {BIZ.phone}</a>
            <Link href="/guide" className="tap underline underline-offset-[6px] decoration-gold decoration-[3px] font-medium">Find your tree in five questions</Link>
          </div>
          <p className="mt-6 text-sm"><Todo>add your story: who you are, where your trees and products come from, and what makes the boutique different. Only add what is true.</Todo></p>
        </div>
        <div className="md:col-span-5 justify-self-center">
          <Image src="/brand/william-co-emblem.webp" alt="William & Co. Christmas Boutique emblem: a gold W with a Santa hat, a lit Christmas tree, pine branches, holly and a red bow" width={560} height={560} sizes="(min-width:768px) 30rem, 80vw" className="w-full max-w-[30rem] h-auto rounded-full" />
        </div>
      </div>
      <Divider className="mt-16" />
      <p className="serif-text text-2xl mt-8">Want to talk to a person? <Link href="/contact" className="underline underline-offset-[6px] decoration-gold decoration-[3px]">Here is how.</Link></p>
    </section>
  );
}
