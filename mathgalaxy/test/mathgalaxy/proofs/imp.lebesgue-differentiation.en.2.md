# imp.lebesgue-differentiation · implication · draft translation

**① First localize.** By the definition of $L^{1}_{loc}$ and countable subadditivity of measure, it suffices to show that for every $N \in \mathbb{N}$ the result holds almost everywhere on the ball $\{|x| \le N\}$. Replacing $f$ by $f\cdot\chi_{B(0, N+1)}$ leaves its local averages at radii less than one unchanged on this ball. Thus we may **assume $f \in L^1$** and modify the function on a null set to make it finite everywhere.

**② Approximate by continuous functions.** Given $\varepsilon > 0$, use `thm.approximation-L1` to choose a **continuous function** $g$ such that

$$\int |g(y) - f(y)| dy < \varepsilon$$

> continued in proofs/imp.lebesgue-differentiation.en.3.md
