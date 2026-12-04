"""Sinh tokens.css từ ../design-tokens.json. Chạy: python3 build-tokens.py
Không sửa tokens.css bằng tay; sửa design-tokens.json rồi chạy lại."""
import json, re, pathlib

here = pathlib.Path(__file__).resolve().parent
src = json.loads((here.parent / "design-tokens.json").read_text(encoding="utf-8"))

def val(v):
    return v["$value"] if isinstance(v, dict) and "$value" in v else v

def resolve(ref):
    m = re.fullmatch(r"\{([^}]+)\}", str(ref))
    if not m:
        return ref
    node = src
    for part in m.group(1).split("."):
        node = node[part]
    return resolve(val(node))

lines = ["/* SINH TỰ ĐỘNG từ docs/02-design/design-tokens.json bằng build-tokens.py. Không sửa tay. */", ":root {"]
for name, ref in src["semantic"]["light"].items():
    lines.append(f"  --{name}: {resolve(ref)};")
for day, v in src["color"]["day"].items():
    lines.append(f"  --day-{day}: {val(v)};")
lines.append(f"  --font-sans: {val(src['font']['family']['sans'])};")
for name, t in src["font"]["scale"].items():
    lines.append(f"  --text-{name}: {t['size']};")
    lines.append(f"  --leading-{name}: {t['lineHeight']};")
    lines.append(f"  --weight-{name}: {t['weight']};")
    if "mobileSize" in t:
        lines.append(f"  --text-{name}-mobile: {t['mobileSize']};")
        lines.append(f"  --leading-{name}-mobile: {t['mobileLineHeight']};")
for k, v in src["space"].items():
    lines.append(f"  --space-{k}: {v};")
for k, v in src["radius"].items():
    lines.append(f"  --radius-{k}: {v};")
for k, v in src["shadow"].items():
    lines.append(f"  --shadow-{k}: {v};")
lines.append(f"  --overlay: {src['overlay']['image']};")
for k, v in src["layout"].items():
    lines.append(f"  --layout-{re.sub(r'([A-Z])', lambda m: '-' + m.group(1).lower(), k)}: {v};")
for k, v in src["motion"]["duration"].items():
    lines.append(f"  --duration-{k}: {v};")
for k, v in src["motion"]["easing"].items():
    lines.append(f"  --ease-{k}: {v};")
for k, v in src["zIndex"].items():
    lines.append(f"  --z-{k}: {v};")
lines.append("}")
lines.append("/* Breakpoint (CSS không dùng biến trong @media): " + ", ".join(f"{k} {v}" for k, v in src["breakpoint"].items()) + " */")
(here / "tokens.css").write_text("\n".join(lines) + "\n", encoding="utf-8")
print("Đã ghi tokens.css")
