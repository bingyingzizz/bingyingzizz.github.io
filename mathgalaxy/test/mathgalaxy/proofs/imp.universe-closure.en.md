# imp.universe-closure · implication · draft translation

def.universe + def.pair + def.function + thm.induction ⇒ prop.universe-closure

Take subsets inside a power set, then construct the natural numbers from sizes of finite subsets

If $B\subseteq X$, then $B\in\mathcal P(X)\in U$, and by transitivity $B\in U$. Pair $X,X$ to get $\{X\}$; then pair $\{X\}$ and $\{X,Y\}$ to obtain $(X,Y)$ in `def.pair`. Use $\{X,Y\}$ as the index set and assign each index to itself. The union axiom of the universe gives $X\cup Y\in U$.

> continued in proofs/imp.universe-closure.en.2.md
