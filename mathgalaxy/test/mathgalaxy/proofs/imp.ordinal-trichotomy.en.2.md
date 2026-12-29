# imp.ordinal-trichotomy · implication · draft translation

**1. Comparability.** By `prop.family-intersection`, form the intersection $\gamma := \alpha \cap \beta$ of the two ordinals. It is transitive: if $x \in y \in \gamma$, then since both $\alpha$ and $\beta$ are transitive, $x$ belongs to both. Hence $\gamma$ is a transitive subset of both $\alpha$ and $\beta$. If $\gamma \ne \alpha$ and $\gamma \ne \beta$, then by `lem.ordinal-elements` we get $\gamma \in \alpha$ and $\gamma \in \beta$, that is, $\gamma \in \alpha \cap \beta = \gamma$. But $\gamma \in \alpha$, and $\in$ is a strict order on $\alpha$, so $\gamma \in \gamma$ is impossible. Thus $\gamma = \alpha$ or $\gamma = \beta$.

> continued in proofs/imp.ordinal-trichotomy.en.3.md
