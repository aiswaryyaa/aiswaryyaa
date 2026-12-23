import { Redirect } from "@/components/Redirect";
import { WrongTurn } from "@/components/WrongTurn";

export default function NotFound() {
  return (
    <>
      {/* A shared link to a trip that was removed. */}
      <Redirect from="/travel-stories/" to="/travel-stories/" />
      <WrongTurn />
    </>
  );
}
