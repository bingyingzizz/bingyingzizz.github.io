# power set axiom　`ax.power`
English entry · root `../`
[in graph](../#n=ax.power)　·　[Chinese page (authoritative)](./ax.power.md)

> English: **reviewed** · reviewed by a second Codex agent; the Chinese page is authoritative.

layer 1 · axiom · cluster The ZFC Axioms (`set.zfc`) · Set Theory

## Statement · **reviewed**
All subsets of a set form a set:

$$\forall A \exists P \forall x [ x \in P \leftrightarrow  x \subseteq A ]$$

By extensionality, such a $P$ is unique and is denoted by $\mathcal{P}(A)$.

## Notes · **reviewed**
Both $\emptyset$ and $A$ always belong to $\mathcal P(A)$; see `prop.power-set-existence`. There is no surjection from $A$ to $\mathcal P(A)$; see `thm.cantor`.

> continued in nodes/ax.power.en.2.md
