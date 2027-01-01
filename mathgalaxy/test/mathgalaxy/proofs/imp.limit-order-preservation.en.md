# imp.limit-order-preservation · implication · draft translation

def.sequence-limit + def.function-limit + def.function-limit-onesided ⇒ prop.limit-order-preservation

If the limits had reversed order, use half their gap to obtain a contradiction

**Sequences.** If the conclusion fails, so $x>y$, choose $\varepsilon=(x-y)/2>0$. By the definitions of the two finite limits, there are $N_1,N_2$ such that for $n\ge\max(N_0,N_1,N_2)$,
$$x_n>x-\varepsilon=y+\varepsilon>y_n,$$
contradicting the eventual inequality $x_n\le y_n$.

> continued in proofs/imp.limit-order-preservation.en.2.md
