# imp.integral-order · implication · reviewed translation

**Absolute value.** Write $|f| = f^{+} + f^{-}$, where $f^{+} := \max(f, 0)$ and $f^{-} := \max(-f, 0)$ are both continuous functions composed with $f$ and are integrable. Indeed, by the oscillation criterion use $\omega(|f|) \le \omega(f)$ on each subinterval. The positive and negative parts satisfy the same oscillation bound because both truncations are nonexpansive.

Since $-|f| \le f \le |f|$, monotonicity gives

$$-\int |f| \le \int f \le \int |f| \quad\Longrightarrow\quad \Bigl| \int_a^b f \Bigr| \le \int_a^b |f|$$

**Basic estimate.** If $|f| \le M$ then monotonicity gives $\int |f| \le \int M = M(b - a)$. Combine this with the preceding inequality. ∎

> continued in proofs/imp.integral-order.en.3.md
