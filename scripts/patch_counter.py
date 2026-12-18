import re

COUNTER_ID = "mc.yandex.ru/metrika/tag.js?id=115174681"
DZEN_ID = "dzen.ru/media/id/61955156a9900a5adfec34bc"

HANDLER = (
    "<script>\n"
    "(function(){var GOAL='dzen_click';document.addEventListener('click',"
    "function(e){var el=e.target;while(el&&el.tagName!=='A'){el=el.parentNode;}"
    "if(el&&el.tagName==='A'){var h=el.getAttribute('href')||'';"
    "if(h.indexOf('" + DZEN_ID + "')>-1&&typeof ym==='function'){"
    "try{ym(115174681,'reachGoal',GOAL);}catch(err){}}}},true);})();\n"
    "</script>\n"
)


def patch(fname, index_src):
    src = open(fname, encoding="utf-8").read()
    out = src
    changed = False
    if COUNTER_ID not in out:
        m = re.search(r"<!-- Yandex\.Metrika counter -->.*?<!-- /Yandex\.Metrika counter -->", index_src, re.S)
        assert m, "metrika block not found in index.html"
        block = m.group(0)
        assert out.count("</head>") == 1, "unexpected </head> count in " + fname
        out = out.replace("</head>", block + "\n</head>")
        changed = True
    if "dzen_click" not in out:
        assert out.count("</body>") == 1, "unexpected </body> count in " + fname
        out = out.replace("</body>", HANDLER + "</body>")
        changed = True
    if changed:
        open(fname, "w", encoding="utf-8").write(out)
        print("patched:", fname, "new size:", len(out))
    else:
        print("already patched:", fname)


index_src = open("index.html", encoding="utf-8").read()
for f in ["index.html", "catalog.html", "catalog-2.html"]:
    patch(f, index_src)
print("done")
