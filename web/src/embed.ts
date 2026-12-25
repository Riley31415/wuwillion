// embed.html: the embed image's editor, or, in the editor's frame (?scene), the scene it shows
import { startEditor } from "./embed/editor.js";
import { startScene } from "./embed/scene.js";

if (new URLSearchParams(location.search).has("scene")) startScene();
else startEditor();
