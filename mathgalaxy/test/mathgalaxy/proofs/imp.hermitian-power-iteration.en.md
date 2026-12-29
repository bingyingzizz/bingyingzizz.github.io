# imp.hermitian-power-iteration · implication · draft translation

cor.hermitian-spectral ⇒ prop.hermitian-power-iteration

Factor out the power of the dominant eigenvalue and compare orthogonal components

Use the spectral theorem for Hermitian matrices to choose an orthonormal eigenbasis $u_i$. Write $x=\sum_i c_i u_i$, where $c_1\ne0$. Then
$$A^kx=\lambda_1^k(c_1u_1+w_k),\qquad w_k=\sum_{i>1}c_i(\lambda_i/\lambda_1)^ku_i.$$
The two terms are orthogonal, so $A^kx\ne0$ and $\|w_k\|^2\le q^{2k}\sum_{i>1}|c_i|^2$. After normalization the distance to $L$ is $\|w_k\|/\sqrt{|c_1|^2+\|w_k\|^2}$, at most $\|w_k\|/|c_1|$. If $\lambda_1<0$, normalization still leaves alternating signs.

> continued in proofs/imp.hermitian-power-iteration.en.2.md
