# imp.hartogs-order-types · implication · draft translation

def.ordinal + lem.ordinal-elements + thm.wellorder-ordinal + ax.repl + thm.ordinal-trichotomy + ax.power + ax.sep + thm.product ⇒ thm.hartogs

Collecting the order types of all well-orderings of subsets

Consider all pairs satisfying $D\subseteq X$ and for which $R$ is a well-ordering of $D$, written $(D,R)$. Using `ax.power` and `thm.product`, first construct a set containing all candidate pairs, then use `ax.sep` to select the pairs satisfying these conditions. They form a subset of $\mathcal P(X)\times\mathcal P(X\times X)$. By `thm.wellorder-ordinal`, each pair has a unique ordinal order type. Collect these order types using `ax.repl` to obtain the set $A$.

> continued in proofs/imp.hartogs-order-types.en.2.md
