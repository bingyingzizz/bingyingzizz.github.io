# imp.orthogonal-family-summation · implication · draft translation

Thus $(s_{F_n})$ is Cauchy and by completeness converges to some $s\in H$. For any finite set $J\supseteq F_n$ we likewise have $\|s_J-s_{F_n}\|^2<2^{-n}$, so the triangle inequality gives $s_J\to s$, convergence of the net over all finite subsets. Norm continuity gives $\|s\|^2=S$.

Conversely, if $s_J\to s$, there exists finite $F$ such that $\|s_J\|\le\|s\|+1$ for all $J\supseteq F$. For arbitrary finite $J$, its union with $F$ is still finite, so

$$\sum_{i\in J}\|v_i\|^2\le\|s_{J\cup F}\|^2\le(\|s\|+1)^2.$$

> continued in proofs/imp.orthogonal-family-summation.en.3.md
