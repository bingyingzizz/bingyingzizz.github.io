# imp.dg-struct · implication · reviewed translation

**Second equation.** If the frame is of class $C^2$, then $\mathrm d^2 e_j=0$ and $\omega^i_{\ j}$ is of class $C^1$. Fix $j$ and differentiate the same expansion to obtain
$$\begin{aligned}
0&=\sum_k\bigl((\mathrm d\omega^k_{\ j})e_k-\omega^k_{\ j}\wedge\mathrm de_k\bigr)\\
&=\sum_i\Bigl(\mathrm d\omega^i_{\ j}-\sum_k\omega^k_{\ j}\wedge\omega^i_{\ k}\Bigr)e_i.
\end{aligned}$$
By `prop.exterior-graded-product`, interchanging two one-forms changes the sign of their wedge product. Comparing the coefficients of each $e_i$ gives $\mathrm d\omega^i_{\ j}+\sum_k\omega^i_{\ k}\wedge\omega^k_{\ j}=0$.

[Chinese original](./imp.dg-struct.md)
