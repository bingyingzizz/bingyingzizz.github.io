# Kan extension　`def.kan-extension`
English entry · root `../`
[in graph](../#n=def.kan-extension)　·　[Chinese page (authoritative)](./def.kan-extension.md)

## Statement · **reviewed**
Given functors $p:\mathcal C\to\mathcal C'$ and $F:\mathcal C\to\mathcal D$, write precomposition along $p$ as $p^*G=G\circ p$. A **left Kan extension** consists of $p_!F:\mathcal C'\to\mathcal D$ and a natural transformation $\eta:F\to p^*p_!F$ such that for each $G:\mathcal C'\to\mathcal D$ the following map is a bijection.
$$\operatorname{Nat}(p_!F,G)\longrightarrow\operatorname{Nat}(F,p^*G),\qquad u\longmapsto (p^*u)\eta.$$
A **right Kan extension** consists of $p_*F$ and $\varepsilon:p^*p_*F\to F$ such that


> continued in nodes/def.kan-extension.en.3.md
