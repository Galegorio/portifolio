import type { IllustrationKind } from "@/types/content";
import { ApiIllustration } from "./ApiIllustration";
import { BallotIllustration } from "./BallotIllustration";
import { ChatIllustration } from "./ChatIllustration";
import { PixelCatIllustration, PixelIslandIllustration } from "./PixelIllustrations";
import { RoutesIllustration } from "./RoutesIllustration";

const illustrations: Record<IllustrationKind, () => React.JSX.Element> = {
  routes: RoutesIllustration,
  api: ApiIllustration,
  ballot: BallotIllustration,
  chat: ChatIllustration,
  "pixel-island": PixelIslandIllustration,
  "pixel-cat": PixelCatIllustration,
};

export function ProjectIllustration({ kind }: { kind: IllustrationKind }) {
  const Illustration = illustrations[kind];
  return <Illustration />;
}
