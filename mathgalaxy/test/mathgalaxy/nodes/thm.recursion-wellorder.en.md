# transfinite recursion　`thm.recursion-wellorder`
English entry · root `../`
[in graph](../#n=thm.recursion-wellorder)　·　[Chinese page (authoritative)](./thm.recursion-wellorder.md)

> English: **draft** · machine-drafted, pending author review; the Chinese page is authoritative.

layer 8 · theorem · cluster Ordinals and Transfinite Recursion (`set.ordinal`) · Set Theory

## Statement · **draft**
Let $(W,\preceq)$ be a well-ordered set and write $W_{<w}=\{v\in W:v\prec w\}$. Let $G$ be an operation given by a formula, possibly with fixed set parameters. Assume that for each $w\in W$ and every function on $W_{<w}$, say $g$, the value $G(g)$ is a uniquely determined set. Then there exists a unique function $F$ with domain $W$ such that
$$F(w)=G(F\upharpoonright W_{<w})\qquad(w\in W).$$

> continued in nodes/thm.recursion-wellorder.en.2.md
