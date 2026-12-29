# imp.pseudoinverse-minimal-solution · implication · draft translation

Suppose $A$ is a matrix with $m$ rows and $n$ columns. Take the decomposition from `thm.svd`, namely $A=U\Sigma V^{\dagger}$. Put $y=V^{\dagger}x,c=U^{\dagger}b$. Since unitary matrices preserve the norm, $\|Ax-b\|_2^2=\|\Sigma y-c\|_2^2$. Let the rank be $r$. Expanding gives
$$\|\Sigma y-c\|_2^2=\sum_{i=1}^r|\sigma_i y_i-c_i|^2+\sum_{i=r+1}^{m}|c_i|^2.$$
The latter term is independent of $y$, and all the squared terms in the former that correspond to positive singular values can simultaneously be made zero, namely $y_i=c_i/\sigma_i$. The remaining unknown coordinates can be chosen arbitrarily without changing the residual, but to minimize $\|x\|_2=\|y\|_2$, they must all

> continued in proofs/imp.pseudoinverse-minimal-solution.en.3.md
