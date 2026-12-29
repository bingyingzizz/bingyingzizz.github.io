# imp.dini · implication · draft translation

Combining these: when $y \in U_x$, $f(y) - f_{n_x}(y) < 3\varepsilon$.
3. $\{U_x\}_{x \in X}$ is an open cover of the compact space $X$. Extract a finite subcover $U_{x_1}, \ldots, U_{x_k}$ and put $N := \max\{n_{x_1}, \ldots, n_{x_k}\}$.
4. For any $y \in X$, the point $y$ belongs to some $U_{x_j}$. By **monotonicity**, whenever $n \ge N \ge n_{x_j}$, $f_{n}(y) \ge f_{n_{x_j}}(y)$, hence $f(y) - f_n(y) \le f(y) - f_{n_{x_j}}(y) < 3\varepsilon$.

Thus $\sup_y |f(y) - f_n(y)| \le 3\varepsilon$ for every $n \ge N$, i.e. $f_n \rightrightarrows f$. ∎

> continued in proofs/imp.dini.en.4.md
