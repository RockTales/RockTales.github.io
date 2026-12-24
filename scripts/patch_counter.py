#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""patch_counter.py — счётчик кликов по ссылкам Дзен для витрины RockTales.

Заменяет ссылки на статьи канала по слаг-карте (slug_map.json).
Обновлено 24.12.2026: канал переехал на дзен-слаг rocktales,
DZEN_ID теперь 'dzen.ru/media/rocktales' (было 'dzen.ru/media/id/<hex>').
"""
import json
import os
import re

DZEN_ID = "dzen.ru/media/rocktales"
HERE = os.path.dirname(os.path.abspath(__file__))
MAP = os.path.join(HERE, "slug_map.json")

with open(MAP, encoding="utf-8") as f:
    SLUGS = json.load(f)

def patch(text: str) -> str:
    return re.sub(
        r"https://" + re.escape(DZEN_ID) + r"/([a-z0-9_-]+)",
        lambda m: "https://" + DZEN_ID + "/" + SLUGS.get(m.group(1), m.group(1)),
        text,
    )

if __name__ == "__main__":
    import sys
    target = sys.argv[1] if len(sys.argv) > 1 else "index.html"
    with open(target, encoding="utf-8") as f:
        txt = f.read()
    with open(target, "w", encoding="utf-8") as f:
        f.write(patch(txt))
    print("patched", target)
