# imp.fa-bessel-l2 · implication · draft translation

Surjectivity: given $(\lambda_i)\in\ell^2(I)$, take the orthogonal family $v_i=\lambda_i e_i$. It is square summable. By `prop.orthogonal-family-summation`, the net of finite partial sums $s_J=\sum_{i\in J}\lambda_i e_i$ converges to some $x\in H$. Fix $i$. Whenever $J$ contains $i$, we have $\langle s_J,e_i\rangle=\lambda_i$; by the Cauchy–Schwarz inequality, $|\langle x-s_J,e_i\rangle|\le\|x-s_J\|$, hence $\langle x,e_i\rangle=\lambda_i$.

> continued in proofs/imp.fa-bessel-l2.en.4.md
