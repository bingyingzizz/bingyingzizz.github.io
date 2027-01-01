# imp.ext-abelian-groups · implication · reviewed translation

As in `thm.mod-enough-projectives`, take a surjection $F\to M$ from a free module over the integers onto $M$, and call its kernel $K$. The ring of integers is a principal ideal domain, so by `thm.pid-free-submodule`, $K$ is free, and therefore $0\to K\to F\to M\to0$ is a free resolution of length one. By `thm.ext-balanced`, Ext is computed by applying $\operatorname{Hom}(-,N)$ to the resolution, so it can be nonzero only in degrees zero and one, and in degree zero it is the ordinary Hom. For $k\ge1$, take the free resolution $\mathbb Z\xrightarrow{k}\mathbb Z$ of $\mathbb Z/k\mathbb Z$; the resulting Hom cochain complex is $N\xrightarrow{k}N$, whose kernel and cokernel are $N[k]$ and $N/kN$ respectively.

[Chinese original](./imp.ext-abelian-groups.md)
