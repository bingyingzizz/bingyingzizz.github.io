# imp.cg-function-space · implication · draft translation

$$A = \operatorname{pr}_{T'}(B), \qquad B := \bigcap_{x\in X} B_{x}, \qquad B_{x} := \{\,(t',t)\in T'\times T : \mathrm{ev}_{x}h(t') = \mathrm{ev}_{x}g(t)\,\};$$
- $B_{x}$ is the inverse image of the diagonal $\Delta_{Y}$ under the continuous map $(\mathrm{ev}_{x}h)\times(\mathrm{ev}_{x}g) : T'\times T\to Y\times Y$. Since $Y$ is weak Hausdorff, $\Delta_{Y}$ is $k$-closed (`prop.weak-hausdorff-k-closed`). By Tychonoff's theorem, $T'\times T$ is compact Hausdorff, so $B_{x}$ is closed.
- The intersection $B$ of closed sets is closed. Since $T'\times T$ is compact and $T'$ Hausdorff, by `prop.compact-hausdorff-closed-map` the projection $\operatorname{pr}_{T'} : T'\times T\to T'$ is a closed 

> continued in proofs/imp.cg-function-space.en.4.md
