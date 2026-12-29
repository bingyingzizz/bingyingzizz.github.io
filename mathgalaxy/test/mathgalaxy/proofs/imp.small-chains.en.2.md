# imp.small-chains · implication · draft translation

**Subdivision and chain homotopy.** On `def.standard-simplex` construct `def.barycentric-subdivision` and its `def.chain-homotopy` with the identity. For an ordered affine face $\tau$ of the standard simplex, let $b_\tau$ be its barycenter and $b*c$ denote coning by inserting $b$ first in each affine chain vertex list. Alternating boundary gives $\partial(b*c)=c-b*(\partial c)$, using augmentation in degree zero and coning the empty face to the vertex. On vertices set $\mathrm{Sd}=\mathrm{id}$ and $T=0$. Recursively on positive-dimensional faces put
$$\mathrm{Sd}\,\tau=b_\tau*(\mathrm{Sd}\,\partial\tau),\qquad T\tau=b_\tau*(\mathrm{Sd}\,\tau-\tau-T\partial\tau).$$
By induction and $\partial^2=0$, the 

> continued in proofs/imp.small-chains.en.3.md
