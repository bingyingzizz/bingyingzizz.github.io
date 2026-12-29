# imp.dg-struct · implication · reviewed translation

**First equation.** The map $r$ is of class $C^2$, so $\mathrm d^2r=0$. The frame is of class $C^1$, hence $\omega^i=\langle\mathrm dr,e_i\rangle$ is also of class $C^1$. Apply the graded product rule to $\mathrm dr=\sum_j\omega^j e_j$. Since $\omega^j$ has degree one, the second term has a minus sign:
$$\begin{aligned}
0&=\sum_j\bigl((\mathrm d\omega^j)e_j-\omega^j\wedge\mathrm de_j\bigr)\\
&=\sum_i\Bigl(\mathrm d\omega^i-\sum_j\omega^j\wedge\omega^i_{\ j}\Bigr)e_i.
\end{aligned}$$
In the last step substitute $\mathrm de_j=\sum_i\omega^i_{\ j}e_i$. Comparing the frame components pointwise shows that all two-forms in parentheses vanish.

> continued in proofs/imp.dg-struct.en.3.md
