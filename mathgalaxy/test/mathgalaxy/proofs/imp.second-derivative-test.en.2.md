# imp.second-derivative-test · implication · draft translation

Here matrices carry the operator norm. Since the Hessian entries are continuous and $\|\theta h\|\le\|h\|$, for each $\varepsilon>0$ all sufficiently small $h$ satisfy $|R(h)|\le\varepsilon\|h\|^2$.

By equality of mixed partial derivatives, $H_f(a)$ is real symmetric. If positive definite, the spectral theorem gives a positive smallest eigenvalue $\lambda$, and estimating term by term in an orthonormal eigenbasis gives $h^{\mathsf T}H_f(a)h\ge\lambda\|h\|^2$. Take $\varepsilon=\lambda/4$; the increment of the function is at least $\lambda\|h\|^2/4>0$. In the negative-definite case $-H_f(a)$ is positive definite, and the same conclusion applies to $-f$.

> continued in proofs/imp.second-derivative-test.en.3.md
