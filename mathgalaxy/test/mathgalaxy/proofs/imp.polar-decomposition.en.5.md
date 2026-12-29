# imp.polar-decomposition · implication · draft translation

If $m=n$, choose an orthonormal basis of $(\ker A)^\perp$; its images form an orthonormal basis of $\operatorname{im}A$. Extend each to a basis of the entire space, then apply Gram–Schmidt, leaving the original orthonormal family unchanged. Match the added basis vectors to obtain a unitary matrix $U$ (orthogonal in the real case). Thus $UP=A$, and $UPU^{\dagger}$ is positive semidefinite and squares to $AA^{\dagger}$, hence $QU=A$. In any decomposition $A=UB$, if $B$ is positive semidefinite, then $B^2=A^{\dagger}A$, so $B=P$. Similarly the left factor must be $Q$. Since $A$ and $P$ have the same kernel, the kernel criterion for invertibility of square matrices shows that $A$ is invertible if and only if $P$ is invertible.

> continued in proofs/imp.polar-decomposition.en.6.md
