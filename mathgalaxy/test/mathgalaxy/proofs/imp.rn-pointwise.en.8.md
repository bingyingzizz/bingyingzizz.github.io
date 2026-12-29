# imp.rn-pointwise · implication · draft translation

**⑥ Apply the covering lemma again.** Let $V_\varepsilon = \bigcup_{x \in F_k} B_x$ (an open subset of $U$, so $\lambda(V_\varepsilon) \le \lambda(U) < \varepsilon$).

If $m(V_\varepsilon)=0$, the desired estimate holds directly. Otherwise take any finite real number $0<c < m(V_\varepsilon)$. The **covering lemma** selects disjoint balls $B_{x_1}, \ldots , B_{x_j}$ with $\sum m(B_{x_i}) > 3^{-n} c$.

Thus

$$c < 3^n \sum_i m(B_{x_i}) \le 3^n k \sum_i \lambda(B_{x_i}) \le 3^n k\cdot\lambda(V_\varepsilon) \le 3^n k \varepsilon$$

> continued in proofs/imp.rn-pointwise.en.9.md
