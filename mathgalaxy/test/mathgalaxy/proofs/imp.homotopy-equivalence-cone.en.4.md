# imp.homotopy-equivalence-cone · implication · reviewed translation

**Sufficiency.** Suppose $M(f)$ is contractible. Then $M(f)$ and its shift $M(f)[-1]$ are both zero objects in the homotopy category. For any complex $P$, applying to the cone triangle of $f$ the cohomological functor $\operatorname{Hom}_{\mathbf K}(P,-)$ of `prop.cohomological-functor-sequence` gives the exact segment
$$0=\operatorname{Hom}_{\mathbf K}(P,M(f)[-1])\to\operatorname{Hom}_{\mathbf K}(P,K)\xrightarrow{f_*}\operatorname{Hom}_{\mathbf K}(P,L)\to\operatorname{Hom}_{\mathbf K}(P,M(f))=0.$$
So $f_*$ is a bijection for every $P$, and it is natural in $P$. By `lem.yoneda`, $f$ is invertible in the homotopy category, that is, it is a homotopy equivalence.

[Chinese original](./imp.homotopy-equivalence-cone.md)
