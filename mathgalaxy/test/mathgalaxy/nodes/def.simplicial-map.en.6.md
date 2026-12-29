# simplicial map　`def.simplicial-map`
English entry · root `../`
[in graph](../#n=def.simplicial-map)　·　[Chinese page (authoritative)](./def.simplicial-map.md)

**Simplicial maps are too restrictive.** An arbitrary continuous map between two complexes generally is not simplicial, and in general need not even map simplices to simplices. The simplest counterexample folds $[0, 1]$ onto itself in an upside-down $\vee$ shape: the map is $t \mapsto 2t$ ($t \le 1/2$) and $t \mapsto 2 - 2t$ ($t \ge 1/2$). It is continuous but not simplicial. The issue is not that the image is not a simplex (the image is precisely $[0,1]$), but that the **vertex extension does not agree**: both endpoints map to $0$, so their linear extension must be constantly $0$, whereas the midpoint $1/2$ maps to $1$.

> continued in nodes/def.simplicial-map.en.7.md
