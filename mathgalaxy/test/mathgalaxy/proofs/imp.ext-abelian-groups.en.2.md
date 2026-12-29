# imp.ext-abelian-groups · implication · draft translation

As shown in `thm.mod-enough-projectives`, take an epimorphism from a free integer module onto $M$, denoted $F\to M$, with kernel $K$. The integers form a principal ideal domain, so by `thm.pid-free-submodule`, $K$ is free, and $0\to K\to F\to M\to0$ is a free resolution of length one. By `thm.ext-balanced`, Ext is computed by applying $\operatorname{Hom}(-,N)$ to the resolution, and can be nonzero only in degrees zero and one; degree zero is ordinary Hom. For $k\ge1$, take the free resolution of $\mathbb Z/k\mathbb Z$ given by $\mathbb Z\xrightarrow{k}\mathbb Z$. The resulting Hom cochain complex is $N\xrightarrow{k}N$, with kernel and cokernel $N[k]$ and $N/kN$, respectively.

[Chinese original](./imp.ext-abelian-groups.md)
