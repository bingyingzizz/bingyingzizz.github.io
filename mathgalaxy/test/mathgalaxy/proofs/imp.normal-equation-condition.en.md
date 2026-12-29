# imp.normal-equation-condition · implication · draft translation

def.matrix-condition-number + thm.svd + prop.matrix-norm-singular-values + prop.pseudoinverse-svd + prop.conjugate-transpose-laws ⇒ prop.normal-equation-condition

The singular values are squared individually in the normal equations

By `thm.svd`, write $A=U\Sigma V^{\dagger}$. Full column rank ensures $\sigma_n>0$. By `prop.matrix-norm-singular-values`, $\|A\|_2=\sigma_1$; by `prop.pseudoinverse-svd`, the nonzero singular values of $A^+=V\Sigma^+U^{\dagger}$ are the reciprocals of the positive singular values of the original matrix, so $\|A^+\|_2=1/\sigma_n$. Substitution into the definition of the spectral condition number gives $\kappa_2(A)=\sigma_1/\sigma_n$.

> continued in proofs/imp.normal-equation-condition.en.2.md
