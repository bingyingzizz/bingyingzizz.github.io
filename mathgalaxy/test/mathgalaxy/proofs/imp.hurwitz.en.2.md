# imp.hurwitz · implication · draft translation

**Step 2: Uniform convergence makes the perturbation small.** By `def.compact-uniform-convergence`, on the compact set $\overline{B(z_0, r)}$, $f_k \rightrightarrows f$, so for sufficiently large $k$, at every point on the circle

$$|f_k(z) - f(z)| \le \|f_k - f\|_{\infty} < m \le |f(z)|.$$

**Step 3: Apply Rouché.** On the circle $|z - z_0| = r$ take $f$ as the main term and $f_k - f$ as the perturbation. Rouché's theorem says $f$ and $f + (f_k - f) = f_k$ have the same total number of zeros inside the circle, counted with multiplicity. The strict inequality gives $|f_k|>0$ on the circle, so there are no boundary zeros either.

> continued in proofs/imp.hurwitz.en.3.md
