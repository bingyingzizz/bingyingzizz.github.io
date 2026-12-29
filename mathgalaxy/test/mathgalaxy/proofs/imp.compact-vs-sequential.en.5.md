# imp.compact-vs-sequential · implication · draft translation

**The product space.** The discrete two-point space is finite and hence compact. By `thm.tykhonov`, its product space is compact. Let $x_n(A)=1$ when $n\in A$, and zero otherwise. Given any subsequence $(x_{n_k})$, choose the coordinate $A=\{n_{2j}:j\ge1\}$. The subsequence takes alternately the values zero and one in that coordinate, so it cannot converge in the discrete space. By `prop.product-continuity`, the subsequence cannot converge in the product space either. Thus the original sequence has no convergent subsequence.

[Chinese original](./imp.compact-vs-sequential.md)
