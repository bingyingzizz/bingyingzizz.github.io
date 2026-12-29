# imp.ac-set-projective · implication · draft translation

Conversely, let $I$ and each $A_i$ be $U$-small sets, with each $A_i$ nonempty. First verify that the disjoint union
$$E=\bigsqcup_{i\in I}A_i=\bigcup_{i\in I}\bigl(\{i\}\times A_i\bigr)$$
is still $U$-small. For each $i\in I$, by transitivity of the universe, $i\in U$. By `prop.universe-closure`, the singleton $\{i\}$ belongs to $U$, and the set of ordered pairs $\{i\}\times A_i$ belongs to $U$ as well. Then $i\mapsto\{i\}\times A_i$ is a function from $I\in U$ to $U$, and by condition 4 of `def.universe` the union $E$ of this family belongs to $U$.

> continued in proofs/imp.ac-set-projective.en.3.md
