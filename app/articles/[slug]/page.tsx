import { DocPage, docMetadata, docParams } from "@/components/library/DocPage";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docParams("articles");
export const generateMetadata = ({ params }: P) => docMetadata("articles", params);
export default function Page({ params }: P) {
  return <DocPage kind="articles" params={params} />;
}
