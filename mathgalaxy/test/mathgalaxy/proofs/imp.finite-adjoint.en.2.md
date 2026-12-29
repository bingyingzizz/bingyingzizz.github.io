# imp.finite-adjoint · implication · draft translation

Now suppose both spaces have positive dimension. By Gram–Schmidt, choose an orthonormal basis of each. Expand the inner product of two vectors: cross terms vanish by orthogonality, and basis vectors with matching indices have inner product $1$. Thus the inner product in coordinates is the standard one, linear in its first argument. Let the matrix of $T$ be $A$. By the correspondence between linear maps and matrices, $A^{\dagger}$ determines a linear map $S:W\to V$. Using the conjugate-transpose rules, if $v,w$ have coordinates $x,y$, then
$$\langle Tv,w\rangle_W=y^{\dagger}Ax=(A^{\dagger}y)^{\dagger}x=\langle v,Sw\rangle_V.$$
If $S'$ also satisfies the identity, then for every $w$ the vector $(S-S')w$ is orthogonal to all $v$. 

> continued in proofs/imp.finite-adjoint.en.3.md
