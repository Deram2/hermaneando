#!/usr/bin/env python3
"""Genera memories.js a partir de seis fotos y seis mensajes .txt."""
from pathlib import Path
import json

ROOT = Path(__file__).parent
PHOTO_EXTS = (".jpg", ".jpeg", ".png", ".webp")

def main():
    items = []
    for number in range(1, 7):
        photo = next((ROOT / "assets" / "fotos" / f"foto{number}{ext}" for ext in PHOTO_EXTS
                      if (ROOT / "assets" / "fotos" / f"foto{number}{ext}").is_file()), None)
        message_path = ROOT / "assets" / "mensajes" / f"mensaje{number}.txt"
        if photo is None:
            raise SystemExit(f"Falta foto{number} (jpg, jpeg, png o webp) en assets/fotos/")
        if not message_path.is_file():
            raise SystemExit(f"Falta {message_path.relative_to(ROOT)}")
        message = message_path.read_text(encoding="utf-8").strip()
        items.append({"photo": photo.relative_to(ROOT).as_posix(), "title": f"Parada {number}", "message": message})
    payload = "window.MEMORIES = " + json.dumps(items, ensure_ascii=False, indent=2) + ";\\n"
    (ROOT / "memories.js").write_text(payload, encoding="utf-8")
    print("Listo: memories.js actualizado con 6 fotos y 6 mensajes.")

if __name__ == "__main__":
    main()
