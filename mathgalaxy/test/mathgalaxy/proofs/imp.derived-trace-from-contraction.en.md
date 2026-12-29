# imp.derived-trace-from-contraction · implication · draft translation

def.tensor-contraction + def.trace ⇒ prop.trace-contraction

Compare the component formula with the diagonal sum

Take a tensor field $T$ of type $(1,1)$ ($r = s = 1$). The contraction $\mathrm{C}^{1}_{\,1}T$ has type $(0,0)$, a function. In a chart it is

$$\bigl(\mathrm{C}^{1}_{\,1}T\bigr)_{p} = \sum_{a=1}^{n} T^{a}_{\ a}.$$

**This is the trace.** Write the components of $T$ at a point as a matrix $A = (T^{i}_{\ j})$ (row $i$ is the upper index and column $j$ the lower index). The preceding formula is exactly $\sum_{a} A_{aa} = \operatorname{tr} A$. Thus contraction in type $r = s = 1$ reduces to taking the trace.

> continued in proofs/imp.derived-trace-from-contraction.en.2.md
