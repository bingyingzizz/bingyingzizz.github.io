# imp.lagrange-bracket · implication · reviewed translation

The matrix of a two-form in a system of coordinates means the matrix whose $(i,j)$ entry is $\omega(\partial_{z_i},\partial_{z_j})$. In the Darboux coordinates $z$, it is exactly $J_0$. Let the $(a,i)$ entry of $A$ be $\partial u_a/\partial z_i$. Both are coordinate systems, so $A$ is invertible. By the chain rule, $\partial_{u_a}=\sum_i(A^{-1})_{ia}\,\partial_{z_i}$, so $L=(A^{-1})^{\mathsf T}J_0A^{-1}$. Writing the coordinate formula for the Poisson bracket as $\{f,g\}=\sum_{i,j}\frac{\partial f}{\partial z_i}(J_0)_{ij}\frac{\partial g}{\partial z_j}$ and taking $f=u_a,\ g=u_b$ gives $P=AJ_0A^{\mathsf T}$. Since $J_0^2=-I$, multiplying the two identities gives $LP=-I$. By the definition

> continued in proofs/imp.lagrange-bracket.en.3.md
