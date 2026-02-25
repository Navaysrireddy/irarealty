import { notFound } from "next/navigation";
import Aerocity from "../Aerocity";
import GatewayTower from "../Gatewaytower";
import IraUrbanRanch from "../Iraurbanranch";
import IraTheSquare from "../Irasquare";
import IraElevate from "../Ira-elevate";
import IraNilay from "../IraNilay";
import Moonglade from "../Moonglade";
import M3 from "../M3";  
import Miracle from "../Miracle";
import Aspiration from "../Aspiration";
import Farmlife from "../Farmlife";

export default async function ProjectSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  // 🔥 Fetch project data dynamically
  const res = await fetch(
    `https://irarealty.in/cms/api/Project/getProjectDetail/${slug}`,
    { cache: "no-store" }
  );

  const data = await res.json();
  const project = data?.projectdetail;

  if (!project) {
    notFound();
  }


  switch (slug) {
    case "aerocity":
      return <Aerocity />;

    case "gatewaytower":
    return <GatewayTower />;

   case "ira-urban-ranch":
      return <IraUrbanRanch />;

    case "ira-the-square":
      return <IraTheSquare />;

    case "elevate":
      return <IraElevate />;

     case "ira-nilay":
          return <IraNilay />;
    
        case "moonglade":
          return <Moonglade />;
    
        case "m3":
          return <M3 />;
    
        case "miracle":
      return <Miracle project={project} />;

    case "aspiration":
      return <Aspiration project={project} />;


          case "farmlife":
            return <Farmlife/>;
    
    default:
      notFound();
  }
}
