import { Snapshot } from "../Snapshot";
export const revalidate = 60;
export default function Revalidate() {
  return <Snapshot refresh />;
}
