# imp.stone-cech · implication · draft translation

**Functoriality.** For a continuous map $f:X\to Y$ define the continuous map
$$Q_f:Q_X\to Q_Y,\qquad (Q_f(u))_g=u_{g\circ f}\quad(g\in C(Y,[0,1])).$$
Since $Q_f e_X=e_Y f$, continuity gives $Q_f(\beta X)\subseteq\beta Y$; denote its restriction by $\beta f$. The coordinate formula directly gives preservation of identities and composition, and $e_X$ is natural in $X$.

**Compact Hausdorff case.** Suppose $K$ is compact Hausdorff. By `prop.compact-hausdorff-normal`, $K$ is normal. By `lem.urysohn`, points and closed sets not containing them are separated by continuous functions into $[0,1]$, so $K$ is a $T_{3.5}$ space; in particular, $e_K$ is injective.

> continued in proofs/imp.stone-cech.en.4.md
