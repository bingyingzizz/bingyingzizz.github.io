# eq.net-filter · implication · draft translation

**Agreement of convergence:** If $\mathcal{F} \to x$, every neighborhood $U \ni x$ belongs to $\mathcal{F}$. Choose $\lambda_{0} = (U, x)$. Then for $(F, y) \ge (U, x)$, one has $F \subseteq U$ and $y \in F \subseteq U$, hence $x_{(F,y)} \in U$. The net therefore converges to $x$.

Conversely, the set of values in the tail starting at any index is exactly its first component: the second component of every later index belongs to that set, and holding the first component fixed allows every point of it to occur. Therefore the net eventually lies in a set if and only if that set belongs to the original filter. The tail filter of the constructed net is thus exactly $\mathcal{F}$. Applying this to every neighborhood gives the converse.

> continued in proofs/eq.net-filter.en.5.md
