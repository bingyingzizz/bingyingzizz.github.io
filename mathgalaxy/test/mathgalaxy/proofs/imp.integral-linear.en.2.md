# imp.integral-linear · implication · draft translation

1. Assume $f, g$ integrable. Given $\varepsilon > 0$ choose a partition $P_f$ such that $\sum \omega(f)\Delta x < \varepsilon / 2$, and similarly $P_g$. Put $P = P_f \cup P_g$; refinement cannot increase oscillation sums, so $\sum \omega(f + g)\Delta x \le \sum \omega(f)\Delta x + \sum \omega(g)\Delta x < \varepsilon$. Hence $f + g$ is integrable.
2. For any common partition and tags, $S(f+g,P,\xi)=S(f,P,\xi)+S(g,P,\xi)$. Make the mesh sufficiently small that both sums on the right differ from their integrals by less than $\varepsilon/2$. Then the left side differs from the sum of integrals by less than $\varepsilon$; the definition gives the addition formula.
3. Similarly $S(cf,P,\xi)=cS(f,P,\xi)$. If the

> continued in proofs/imp.integral-linear.en.3.md
