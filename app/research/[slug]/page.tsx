import { DocPage, docMetadata, docParams } from "@/components/library/DocPage";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => docParams("research");
export const generateMetadata = ({ params }: P) => docMetadata("research", params);
export default function Page({ params }: P) {
  return <DocPage kind="research" params={params} />;
}
