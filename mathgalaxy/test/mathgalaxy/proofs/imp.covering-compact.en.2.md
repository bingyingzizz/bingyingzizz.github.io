# imp.covering-compact · implication · draft translation

If $c<0$, take the empty family. Otherwise set $K_j=\{x:|x|\le j,\ \operatorname{dist}(x,U^c)\ge 1/j\}$. For nonempty $U^c$, write $\operatorname{dist}(x,U^c)=\inf_{z\in U^c}|x-z|$; the distance to the empty set is defined as positive infinity. If $U^c$ is nonempty, the triangle inequality gives $|\operatorname{dist}(x,U^c)-\operatorname{dist}(y,U^c)|\le |x-y|$, so the distance to the complement is continuous. If $U^c$ is empty, the latter constraint holds automatically. These sets are therefore closed and bounded, hence compact, and increase to exhaust the open set $U$. By continuity of measure from below, choose $j$ so that $m(K_j)>c$. The original family of balls has a finite subfamily covering $K_j$.

> continued in proofs/imp.covering-compact.en.3.md
