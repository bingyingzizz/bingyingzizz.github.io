# imp.linf-properties · implication · draft translation

**(d) Completeness.** Let $(f_n)$ be a norm Cauchy sequence. For all $f_n$ and all differences $f_m-f_n$, remove simultaneously the points exceeding their respective essential upper bounds; only one null set is removed. Set each representative equal to zero on this null set. Then for each $x$ we have
$$|f_m(x)-f_n(x)|\le\|f_m-f_n\|_\infty.$$
By completeness of the scalar field, every point has a limit $f(x)$. Fix $\varepsilon>0$, and take $j$ such that whenever $m,n\ge j$, the right-hand side is at most $\varepsilon$. Fix $n\ge j$ and let $m\to\infty$, obtaining $|f-f_n|\le\varepsilon$ at every point. This gives uniform convergence and also, from boundedness of some $f_n$, boundedness of the limit. Pointwise 

> continued in proofs/imp.linf-properties.en.6.md
