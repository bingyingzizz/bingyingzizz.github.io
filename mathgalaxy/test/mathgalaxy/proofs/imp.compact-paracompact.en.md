# imp.compact-paracompact · implication (derived) · draft translation

def.compact ⇒ def.paracompact

A finite subcover as a locally finite open refinement

Let $X$ be compact and $\mathcal{U}$ an arbitrary open cover of $X$. By compactness choose a **finite** subcover $U_{1}, \ldots, U_{n}$ and set $\mathcal{V} := \{\, U_{1}, \ldots, U_{n} \,\}$.

Check the two requirements for paracompactness (`def.paracompact`):

1. **Refinement**: $\mathcal{V} \subseteq \mathcal{U}$, so each member already belongs to the original cover;
2. **Local finiteness**: for any point, take the whole space as its neighborhood, which meets at most $n$ members.

Thus every open cover admits a locally finite open refinement, and $X$ is paracompact.

> continued in proofs/imp.compact-paracompact.en.2.md
