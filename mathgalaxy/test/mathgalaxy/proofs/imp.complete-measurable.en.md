# imp.complete-measurable · implication · reviewed translation

def.complete-measure + def.ae + prop.measurable-closure ⇒ prop.complete-measurable

Taking a measurable null envelope and using completeness for its subsets

**$(\implies)$** Suppose $\mu$ is complete.

(a) Let $f$ be measurable and $f = g$ a.e. Choose $N \in \mathcal{M}$ with $\mu(N) = 0$ and $\{f \ne g\} \subseteq N$ (`def.ae`). For any Borel (or open) set $B$,
$$g^{-1}(B) = \bigl(f^{-1}(B) \setminus N\bigr) \cup \bigl(g^{-1}(B) \cap N\bigr).$$
The first set belongs to $\mathcal{M}$. The second is a subset of the null set $N$ and so belongs to $\mathcal{M}$ by completeness. Thus $g$ is measurable.

> continued in proofs/imp.complete-measurable.en.2.md
