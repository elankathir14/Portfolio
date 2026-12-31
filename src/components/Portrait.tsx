import { useState } from "react";

const portraitUrl: string = "";

export function Portrait() {
  const [failed, setFailed] = useState(false);
  return (
    <span className="portrait" aria-hidden="true">
      {portraitUrl && !failed ? (
        <img src={portraitUrl} alt="" onError={() => setFailed(true)} />
      ) : (
        "EK"
      )}
    </span>
  );
}
