# imp.fa-openmap · implication · draft translation

**Finding a ball in the image.** Carry out the following construction whenever $\|y\|<r$. Set $z_0=y$. If $\|z_{n-1}\|<2^{1-n}r$, scaling the preceding inclusion by $2^{-n}$ gives $z_{n-1}\in\overline{u(2^{-n}B_E)}$. We can choose $x_n$ so that
$$\|x_n\|\le2^{-n},\qquad z_n=z_{n-1}-u(x_n),\qquad\|z_n\|<2^{-n}r.$$
Apply the principle of dependent choice to finite initial segments satisfying these conditions to obtain the entire sequence. Put $s_n=\sum_{j=1}^n x_j$. By the geometric series formula, $\|s_n\|\le1$, and when $m>n$, we have $\|s_m-s_n\|\le2^{-n}$. Thus $(s_n)$ is a Cauchy sequence. Since $E$ is a Banach space and $B_E$ is closed, $(s_n)$ converges to some $x\in B_E$. Bounded linear opera

> continued in proofs/imp.fa-openmap.en.4.md
