# partial order　`def.poset`
English entry · root `../`
[in graph](../#n=def.poset)　·　[Chinese page (authoritative)](./def.poset.md)

## Statement · **draft**
Let $\preceq$ be a binary relation on a set $A$. Then $\preceq$ is a **partial order on $A$** if and only if it satisfies all three conditions below.

- **Reflexivity**  $\forall x \in A, x \preceq x$.
- **Antisymmetry**  $\forall x, y \in A ( x \preceq y \wedge y \preceq x \to x = y )$.
- **Transitivity**  $\forall x, y, z \in A ( x \preceq y \wedge y \preceq z \to x \preceq z )$.

The pair $(A, \preceq)$ is called a **partially ordered set** (poset).

> continued in nodes/def.poset.en.4.md
