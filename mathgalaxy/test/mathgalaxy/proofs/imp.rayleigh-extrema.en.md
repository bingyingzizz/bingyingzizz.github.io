# imp.rayleigh-extrema · implication · draft translation

cor.hermitian-spectral + thm.spectral-matrix-real ⇒ prop.rayleigh-extrema

Find bounds in an eigenbasis, then differentiate along arbitrary real-parameter directions

Use the spectral theorem for Hermitian or real symmetric matrices to choose an orthonormal eigenbasis $u_i$. If $x=\sum_i c_i u_i$, then
$$R_A(x)=\frac{\sum_i\lambda_i|c_i|^2}{\sum_i|c_i|^2}.$$
This is a weighted average of real numbers. It equals the maximum precisely when all weights corresponding to strictly smaller eigenvalues vanish. The minimum is analogous. The two endpoints are attained by taking $u_1,u_n$ respectively.

> continued in proofs/imp.rayleigh-extrema.en.2.md
