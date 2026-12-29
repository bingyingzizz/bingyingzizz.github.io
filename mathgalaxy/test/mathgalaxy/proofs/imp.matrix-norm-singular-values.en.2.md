# imp.matrix-norm-singular-values · implication · draft translation

By `thm.svd`, write $A=U\Sigma V^{\dagger}$, so $A^{\dagger}A=V\Sigma^{\dagger}\Sigma V^{\dagger}$. Unitary transformations preserve Euclidean length, hence $\|A\|_2$ equals the greatest amplification of $\Sigma$. Summing the squares coordinatewise gives the upper bound $\max_i\sigma_i$, attained on the first coordinate vector. Also, $\|A\|_F^2=\operatorname{tr}(A^{\dagger}A)$, which by the similarity invariance of the trace in `prop.trace-basic` equals $\operatorname{tr}(\Sigma^{\dagger}\Sigma)=\sum_i\sigma_i^2$.

[Chinese original](./imp.matrix-norm-singular-values.md)
