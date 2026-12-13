import { DocPage, docMetadata, docParams } from "@/components/library/DocPage";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docParams("case-studies");
export const generateMetadata = ({ params }: P) => docMetadata("case-studies", params);
export default function Page({ params }: P) {
  return <DocPage kind="case-studies" params={params} />;
}
