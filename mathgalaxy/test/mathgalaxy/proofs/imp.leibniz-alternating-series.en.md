# imp.leibniz-alternating-series · implication · reviewed translation

thm.abel-dirichlet-series ⇒ thm.leibniz-alternating-series

Prove convergence by Dirichlet's test, then pair consecutive terms of the remainder

The partial sums of $c_n=(-1)^{n-1}$ take only the values $0$ and $1$, so they are bounded. Also $(b_n)$ is monotone and tends to zero. The Dirichlet test in `thm.abel-dirichlet-series` gives convergence of $\sum c_nb_n$.

Fix $N$. For $m\ge1$ put

$$T_m=(-1)^{N}\bigl(S_{N+2m}-S_N\bigr)=\sum_{j=1}^{2m}(-1)^{j-1}b_{N+j}.$$

Pairing terms gives $T_m=\sum_{i=1}^{m}\bigl(b_{N+2i-1}-b_{N+2i}\bigr)\ge0$. Pairing them the other way gives

$$T_m=b_{N+1}-\sum_{i=1}^{m-1}\bigl(b_{N+2i}-b_{N+2i+1}\bigr)-b_{N+2m}\le b_{N+1},$$

> continued in proofs/imp.leibniz-alternating-series.en.2.md
