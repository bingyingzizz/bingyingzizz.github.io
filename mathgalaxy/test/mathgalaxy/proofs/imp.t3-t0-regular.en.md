# imp.t3-t0-regular · implication · draft translation

def.t3-space + def.t0-space + def.t1-space + def.hausdorff + def.regular-space ⇒ prop.t3-t0-regular

Use an open set containing exactly one of the two points to construct a closed set not containing that point

**Deduce Hausdorffness from $T_0$.** Suppose $x\ne y$. By $T_0$ an open set $W$ contains exactly one of them. Exchanging notation if necessary, let $x\in W$ and $y\notin W$. The closed set $F=X\setminus W$ contains $y$ but not $x$. By $T_3$, choose disjoint open sets $U,V$ satisfying $x\in U$ and $F\subseteq V$. Hence $y\in V$, so $X$ is Hausdorff.

> continued in proofs/imp.t3-t0-regular.en.2.md
