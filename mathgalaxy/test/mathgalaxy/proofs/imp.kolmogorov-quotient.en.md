# imp.kolmogorov-quotient · implication · draft translation

def.t0-space + prop.quotient-continuity ⇒ prop.kolmogorov-quotient

Every open set consists of entire equivalence classes

Denote the quotient map by $q$. If an open set contains a point, it also contains every point with the same family of open neighborhoods. Hence all open sets are saturated. By `prop.quotient-continuity`, the image of an open set under $q$ is open.

**The quotient satisfies $T_0$.** Choose representatives $x,y$ of two distinct classes. Their families of open neighborhoods differ, so an open set $U$ contains exactly one of them. Since $U$ is saturated, the open set $q(U)$ contains exactly one of $q(x),q(y)$.

> continued in proofs/imp.kolmogorov-quotient.en.2.md
