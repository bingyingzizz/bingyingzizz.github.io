# imp.riemann-lebesgue · implication · draft translation

1. Choose at most countably many open intervals $J_k$ covering $D$ with $\sum_k|J_k|<\varepsilon$. For each $x\in[a,b]\setminus D_\varepsilon$ choose a relatively open neighborhood $U_x$ by the oscillation definition with oscillation of $f$ less than $\varepsilon$.
2. By `cor.heine-borel`, $[a,b]$ is compact. The $U_x$ together with $J_k\cap[a,b]$ cover the **whole closed interval**. By `lem.lebesgue-number` choose a Lebesgue number for this cover and choose a partition with mesh smaller than it. Each closed subinterval lies in a cover member.
3. The total contribution to the oscillation sum of subintervals contained in some $U_x$ is at most $\varepsilon(b-a)$. Each remaining subinterval lies in some 

> continued in proofs/imp.riemann-lebesgue.en.6.md
