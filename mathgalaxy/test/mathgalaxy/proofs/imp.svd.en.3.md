# imp.svd · implication · draft translation

$$\langle u_i,u_j\rangle=\frac{\langle v_i,Hv_j\rangle}{\sigma_i\sigma_j}=\frac{\lambda_j\delta_{ij}}{\sigma_i\sigma_j}=\delta_{ij}.$$

Extend $u_i$ to an orthonormal basis: at each step choose a vector outside the existing span and apply Gram–Schmidt until the vectors span $\mathbb K^m$. This works also if the initial family is empty or already has full dimension. Let $U,V$ have the two bases as their columns, respectively. By the unitary matrix criterion both are unitary, or orthogonal in the real case. For $i>r$ we have $Av_i=0$, hence $AV=U\Sigma$, and right multiplying by $V^{\dagger}$ gives the decomposition.

> continued in proofs/imp.svd.en.4.md
