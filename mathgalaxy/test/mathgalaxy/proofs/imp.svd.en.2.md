# imp.svd · implication · draft translation

Use the spectral theorem for real symmetric matrices in the real case, and for Hermitian matrices in the complex case, to choose an orthonormal eigenbasis $v_1,\ldots,v_n$; write $Hv_i=\lambda_iv_i$. By self-adjointness and unit length, $\lambda_i=\langle Hv_i,v_i\rangle=\langle v_i,Hv_i\rangle=\|Av_i\|^2\ge0$. In this basis the image of $H$ is spanned by the vectors for all $\lambda_i\ne0$, namely $v_i$, so there are exactly $r$ positive eigenvalues counted with multiplicity. Place them first in decreasing order, and take $\sigma_i=\sqrt{\lambda_i}$ and $u_i=Av_i/\sigma_i$ ($1\le i\le r$). Since all $\lambda_j$ are real, conjugating them in the second argument does not change the coefficients, so for these indices we have

> continued in proofs/imp.svd.en.3.md
