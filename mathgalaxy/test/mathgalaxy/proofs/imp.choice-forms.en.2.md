# imp.choice-forms · implication · reviewed translation

**(3) implies (1).** For an arbitrary family $F$ of nonempty sets, set $D_X=\{X\}\times X$. It is nonempty by `thm.product`. By `prop.ordered-pair-equality`, the sets $D_X$ for distinct indices are pairwise disjoint. Collect them using `ax.repl` and apply the third assertion to obtain a transversal. This transversal is itself the graph of a choice function: for each $X\in F$ exactly one pair $(X,x)$ is selected, and $x\in X$. For an empty family both the transversal and the choice function are the empty set. ∎

[Chinese original](./imp.choice-forms.md)
