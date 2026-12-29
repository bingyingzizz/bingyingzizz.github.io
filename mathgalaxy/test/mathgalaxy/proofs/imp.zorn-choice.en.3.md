# imp.zorn-choice · implication (derived) · draft translation

$f$ is a function: if $(i, a), (i, a') \in f$, then the pairs belong respectively to some $f_{1}, f_{2} \in \mathcal{D}$. Since $\mathcal{D}$ is a chain, we may assume $f_{1} \subseteq f_{2}$. Thus $(i, a), (i, a') \in f_{2}$, and since $f_{2}$ is a function, $a = a'$.

$f \in \mathcal{F}$: $\operatorname{dom} f = \bigcup _{g \in \mathcal{D}} \operatorname{dom} g \subseteq I$, and for $i \in \operatorname{dom} f$ we have $f(i) \in A_i$.

$f$ is an upper bound of $\mathcal{D}$: $f \supseteq g$ holds for every $g \in \mathcal{D}$.

**③ Apply `lem.zorn`** to take a maximal element of $(\mathcal{F}, \subseteq )$, denoted $f$.

> continued in proofs/imp.zorn-choice.en.4.md
