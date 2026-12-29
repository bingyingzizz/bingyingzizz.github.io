# imp.product · implication · draft translation

thm.binunion + def.cartesian-product + prop.ordered-pair-equality + prop.power-set-existence + ax.sep + ax.ext ⇒ thm.product

Binary union, ordered pairs, power sets, and separation $\implies A \times B$ exists

Given arbitrary $A$ and $B$:

1. By `thm.binunion`, $A \cup B$ is a set.
2. For any $a \in A$ and $b \in B$, by `prop.ordered-pair-equality` we can construct the Kuratowski ordered pair $(a, b) = \{\{a\}, \{a, b\}\}$.

Here $\{a\} \subseteq A \cup B$ and $\{a, b\} \subseteq A \cup B$, so $\{a\}, \{a, b\} \in \mathcal{P}(A \cup B)$ and hence $(a, b) \in \mathcal{P}(\mathcal{P}(A \cup B))$.
3. Applying `prop.power-set-existence` twice, $\mathcal{P}(\mathcal{P}(A \cup B))$ is a set. By `ax.sep` form

> continued in proofs/imp.product.en.2.md
