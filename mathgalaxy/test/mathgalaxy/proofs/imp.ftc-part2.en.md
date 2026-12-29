# imp.ftc-part2 · implication · reviewed translation

thm.mvt + def.riemann-integrable ⇒ thm.ftc-riemann-part2

The mean value theorem for derivatives and limits of tagged sums yield the Newton–Leibniz formula

Let $F$ be differentiable with $f := F'$ integrable. Take a partition $P = \{ a = x_0 < \cdots < x_n = b \}$. By the mean value theorem on each subinterval there is $\xi_i \in (x_{i-1}, x_i)$ such that

$$F(x_i) - F(x_{i-1}) = F'(\xi_i)\,\Delta x_i = f(\xi_i)\,\Delta x_i$$

Sum over the subintervals. The left side **telescopes**, giving

$$F(b) - F(a) = \sum_{i} \bigl( F(x_i) - F(x_{i-1}) \bigr) = \sum_i f(\xi_i)\,\Delta x_i = S(f, P, \xi)$$

> continued in proofs/imp.ftc-part2.en.2.md
