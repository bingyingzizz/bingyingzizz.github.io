# imp.acyclic-resolution-computation · implication · draft translation

Regard objects as cochain complexes concentrated in degree zero, and use `prop.left-exact-iff-R0` to replace $R^0F$ in the long exact sequence naturally by $F$. By `thm.derived-long-exact` and `def.f-acyclic`, the cokernel of $F(I^j)\to F(Z^{j+1})$ is $R^1F(Z^j)$, and for $r\ge1$ we have $R^rF(Z^{j+1})\cong R^{r+1}F(Z^j)$. Hence for $n>0$ the cohomology in degree $n$ is exactly $R^1F(Z^{n-1})$, and repeated use of the latter isomorphism yields $R^nF(M)$.

[Chinese original](./imp.acyclic-resolution-computation.md)
