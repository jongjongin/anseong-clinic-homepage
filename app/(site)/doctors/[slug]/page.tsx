import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { doctors, getDoctor } from "@/lib/doctors";
import { getPublishedArticles } from "@/lib/articles";
import JsonLd from "@/components/site/json-ld";
import ArticleList from "@/components/articles/article-list";
const siteUrl = "https://anseong365.com";
type Props = { params: Promise<{ slug: string }> };
export const revalidate = 86400;
export function generateStaticParams() { return doctors.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doctor = getDoctor((await params).slug);
  if (!doctor) notFound();
  return { title: `${doctor.name} 한의사`, description: doctor.summary, alternates: { canonical: `/doctors/${doctor.slug}` } };
}
export default async function DoctorPage({ params }: Props) {
  const doctor = getDoctor((await params).slug);
  if (!doctor) notFound();
  const articles = (await getPublishedArticles()).filter((a) => a.authorSlug === doctor.slug);
  return <main className="mx-auto max-w-4xl px-5 py-12 text-[#454545] sm:py-20">
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Person", name: doctor.name, jobTitle: "한의사", image: `${siteUrl}${doctor.image}`, url: `${siteUrl}/doctors/${doctor.slug}`, worksFor: { "@id": `${siteUrl}/#clinic` }, description: `${doctor.summary}. ${doctor.credentials.join(". ")}` }} />
    <div className="grid gap-8 sm:grid-cols-2"><Image unoptimized src={doctor.image} alt={`${doctor.name} 한의사`} width={600} height={800} className="h-auto w-full rounded-2xl object-contain" /><div><h1 className="text-3xl font-bold">{doctor.name} 한의사</h1><p className="mt-3 text-[#5f5f5f]">{doctor.role}</p><h2 className="mt-8 text-xl font-bold">진료 분야</h2><p className="mt-3">{doctor.summary}</p><h2 className="mt-8 text-xl font-bold">이력</h2><ul className="mt-3 space-y-2 leading-7">{doctor.credentials.map((credential) => <li key={credential}>{credential}</li>)}</ul></div></div>
    <section className="mt-14"><h2 className="mb-6 text-2xl font-bold">작성한 건강정보</h2>{articles.length ? <ArticleList articles={articles} /> : <p className="text-[#5f5f5f]">등록된 글이 없습니다.</p>}</section>
  </main>;
}
