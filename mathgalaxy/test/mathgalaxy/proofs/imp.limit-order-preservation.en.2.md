# imp.limit-order-preservation · implication · draft translation

**Functions.** Suppose $f(t)\le g(t)$ holds in the given punctured neighborhood but $A>B$. Set $\varepsilon=(A-B)/2>0$. By the two limit definitions choose $\delta_1,\delta_2>0$. Then for $t\in D$ and $0<|t-x_0|<\min(\delta_0,\delta_1,\delta_2)$,
$$f(t)>A-\varepsilon=B+\varepsilon>g(t).$$
Since $x_0$ is an accumulation point of $D$, such points exist, contradicting the assumed inequality. Hence $A\le B$. For one-sided limits restrict $D$ to the corresponding side, on which it must still have $x_0$ as an accumulation point; the argument is unchanged.

The final contradiction rules out only $A > B$, so order preservation gives $\le$ and need not give $<$.

[Chinese original](./imp.limit-order-preservation.md)
