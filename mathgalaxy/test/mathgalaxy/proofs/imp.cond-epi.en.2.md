# imp.cond-epi · implication · draft translation

If $p:X\to Y$ is epic, take a free compact Hausdorff space $F$ and $y\in Y(F)$. Epimorphisms admit local lifts, so there is a finite jointly surjective cover $F_i\to F$ and lifts $x_i$ on its members. On $U=\coprod_i F_i$ the finite coproduct criterion combines them into $x\in X(U)$ satisfying $p(x)=q^*y$, where $q:U\to F$ is the joint map. Projectivity of the free object gives a section $s:F\to U$, so $s^*x$ lifts $y$.
Conversely, take any $y\in Y(S)$. By `prop.free-chaus-clopen`, the cardinality of $F=\beta(S^{\mathrm{disc}})$ remains below the test bound. Cover by the free-space surjection $F\to S$ onto $S$. By hypothesis, $y$ lifts after restriction to $F$. Thus $p$ admits local lifts and is epic.

> continued in proofs/imp.cond-epi.en.3.md
