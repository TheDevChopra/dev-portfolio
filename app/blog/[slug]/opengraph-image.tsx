import { docOgImage, ogSize } from "@/components/library/og";
import { docParams } from "@/components/library/DocPage";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Dev Chopra";
export const generateStaticParams = () => docParams("blog");
export default async function OG({ params }: { params: Promise<{ slug: string }> }) {
  return docOgImage("blog", (await params).slug);
}
