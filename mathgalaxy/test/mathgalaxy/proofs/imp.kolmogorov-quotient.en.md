# imp.kolmogorov-quotient · implication · draft translation

def.t0-space + prop.quotient-continuity ⇒ prop.kolmogorov-quotient

Every open set consists of entire equivalence classes

Denote the quotient map by $q$. If an open set contains a point, it contains every point with the same family of open neighborhoods, so every open set is saturated. By `prop.quotient-continuity`, the image of an open set under $q$ is open.

**The quotient satisfies $T_0$.** Two distinct classes have representatives $x,y$ whose families of open neighborhoods differ, so some open set $U$ contains exactly one of them. Since $U$ is saturated, the open set $q(U)$ contains exactly one of $q(x),q(y)$.

> continued in proofs/imp.kolmogorov-quotient.en.2.md
