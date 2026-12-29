# imp.choice-forms · implication · draft translation

**3 implies 1.** For an arbitrary family of nonempty sets $F$, put $D_X=\{X\}\times X$. By `thm.product`, this is a nonempty set. By `prop.ordered-pair-equality`, the sets $D_X$ corresponding to distinct indices are pairwise disjoint: their pairwise intersections are the empty set. Collect them by `ax.repl`, and apply the third statement to obtain a transversal. This transversal is itself the graph of a choice function, since for each $X\in F$ exactly one $(X,x)$ is selected, and $x\in X$. For the empty family, both the transversal and the choice function are empty. ∎

[Chinese original](./imp.choice-forms.md)
