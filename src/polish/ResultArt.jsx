// One shared picture for every result screen: the trophy when it went well, pencil and paper when there is more to practise.
import { useEffect } from "react";
import { Art, Sprite } from "../games/art.jsx";
import { sfx } from "../games/audio.js";
export default function ResultArt({ ok, size = 160 }) {
  useEffect(() => { sfx(ok ? "win" : "tap"); }, [ok]);
  return ok ? <Sprite name="trophy_in" frames={20} size={size} ms={900} className="mid" /> : <Art id="s_ubung" size={size} eager className="em-art mid" />;
}
