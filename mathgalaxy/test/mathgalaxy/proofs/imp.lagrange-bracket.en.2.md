# imp.lagrange-bracket · implication · draft translation

The matrix of a two-form in a coordinate system means the matrix whose $(i,j)$ entry is $\omega(\partial_{z_i},\partial_{z_j})$. In Darboux coordinates $z$ it is precisely $J_0$. Let the $(a,i)$ entry of $A$ be $\partial u_a/\partial z_i$. Both systems are coordinate systems, so $A$ is invertible. By the chain rule, $\partial_{u_a}=\sum_i(A^{-1})_{ia}\,\partial_{z_i}$, and hence $L=(A^{-1})^{\mathsf T}J_0A^{-1}$. Write the coordinate formula for the Poisson bracket as $\{f,g\}=\sum_{i,j}\frac{\partial f}{\partial z_i}(J_0)_{ij}\frac{\partial g}{\partial z_j}$. Taking $f=u_a,\ g=u_b$ gives $P=AJ_0A^{\mathsf T}$. Since $J_0^2=-I$, multiplying the two equations yields $LP=-I$. By the definition

> continued in proofs/imp.lagrange-bracket.en.3.md
