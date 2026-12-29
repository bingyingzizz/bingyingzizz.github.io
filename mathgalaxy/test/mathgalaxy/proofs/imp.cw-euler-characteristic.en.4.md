# imp.cw-euler-characteristic · implication · draft translation

**Alternating rank sum.** By `thm.homotopy-invariance`, $h(U)=h(A)$; by the homology of a point $h(V)=1$. By `thm.sphere-homology`, the alternating sum of ranks for the intersection is $1+(-1)^{m-1}$, with the sphere consisting of two points when $m=1$. The induction hypothesis ensures the alternating sum for $A$ is defined, so by `prop.mv-euler-additivity` the alternating sum for $Y$ is also defined and
$$h(Y)=h(U)+h(V)-h(U\cap V)=h(A)+1-(1+(-1)^{m-1})=h(A)+(-1)^m.$$
Induction proves the formula; `thm.homotopy-invariance` gives homotopy invariance.

[Chinese original](./imp.cw-euler-characteristic.md)
