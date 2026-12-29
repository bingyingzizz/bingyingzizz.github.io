# imp.homotopy-equivalence-cone · implication · draft translation

**Sufficiency.** Suppose $M(f)$ is contractible. Then $M(f)$ and its shift $M(f)[-1]$ are both zero objects in the homotopy category. For any complex $P$, apply to the cone triangle of $f$ the cohomological functor from `prop.cohomological-functor-sequence`, namely $\operatorname{Hom}_{\mathbf K}(P,-)$, to obtain the exact segment
$$0=\operatorname{Hom}_{\mathbf K}(P,M(f)[-1])\to\operatorname{Hom}_{\mathbf K}(P,K)\xrightarrow{f_*}\operatorname{Hom}_{\mathbf K}(P,L)\to\operatorname{Hom}_{\mathbf K}(P,M(f))=0.$$
Thus $f_*$ is bijective for every $P$ and natural in $P$. By `lem.yoneda`, $f$ is invertible in the homotopy category, which means that it is a homotopy equivalence.

[Chinese original](./imp.homotopy-equivalence-cone.md)
