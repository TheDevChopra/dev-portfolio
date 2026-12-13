import { DocPage, docMetadata, docParams } from "@/components/library/DocPage";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docParams("blog");
export const generateMetadata = ({ params }: P) => docMetadata("blog", params);
export default function Page({ params }: P) {
  return <DocPage kind="blog" params={params} />;
}
