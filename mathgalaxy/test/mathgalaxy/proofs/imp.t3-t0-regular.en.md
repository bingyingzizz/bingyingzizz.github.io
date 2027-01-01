# imp.t3-t0-regular · implication · reviewed translation

def.t3-space + def.t0-space + def.t1-space + def.hausdorff + def.regular-space ⇒ prop.t3-t0-regular

Use an open set containing just one of the two points to construct a closed set omitting that point

**Obtaining the Hausdorff property from $T_0$.** Let $x\ne y$. By $T_0$, an open set $W$ contains just one of the two points. Interchanging their names if necessary, suppose $x\in W$ and $y\notin W$. The closed set $F=X\setminus W$ contains $y$ but not $x$. By $T_3$, choose disjoint open sets $U,V$ with $x\in U$ and $F\subseteq V$, so that $y\in V$. Hence $X$ is Hausdorff.

> continued in proofs/imp.t3-t0-regular.en.2.md
