import { PrototypeManagerPage } from "@/components/PrototypeManagerPage";
import { listPrototypes } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function Home() {
  const initialPrototypes = await listPrototypes();

  return <PrototypeManagerPage initialPrototypes={initialPrototypes} />;
}
