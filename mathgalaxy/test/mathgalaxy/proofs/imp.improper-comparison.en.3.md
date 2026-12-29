# imp.improper-comparison · implication · draft translation

l cutoffs give the same limit. At a finite right endpoint $b$, similarly first obtain the sequence limit along cutoffs $b-1/n$ and compare a real cutoff $b-\varepsilon$ to $b-1/n$ closer to $b$.
2. **Absolute convergence $\implies$ convergence:** if $\int |f|$ converges, then for $p < q$, $\bigl| \int_p^q f \bigr| \le \int_p^q |f|$. The right side can be arbitrarily small by Step 1, so $\int f$ converges.
3. **Comparison:** assume $|f| \le g$ near the endpoint. If $\int g$ converges, by Step 1 $\int_p^q |f| \le \int_p^q g$ can be made arbitrarily small, so $\int |f|$ converges; by Step 2, $\int f$ converges.
4. **Monotonicity for nonnegative functions:** when $f \ge 0$, $R \mapsto \int_a^R f$

> continued in proofs/imp.improper-comparison.en.4.md
