# imp.riemann-lebesgue · implication · draft translation

$$\sum_i \omega_i \Delta x_i \le \varepsilon (b - a) + 2M\varepsilon .$$

Since $\varepsilon$ is arbitrary, $f$ is integrable by the oscillation criterion (`thm.riemann-criterion`).

**($\implies$)** Suppose $f$ is integrable. Fix $k \ge 1$ and $\eta > 0$. By the oscillation criterion choose a partition $P = \{ x_0 < \cdots < x_n \}$ with $\sum_i \omega_i \Delta x_i < \eta / k$, where $\omega_i$ is the oscillation of $f$ on $[x_{i-1}, x_i]$. Put $S := \{ i : \omega_i \ge 1/k \}$, then

$$\sum_{i \in S} \Delta x_i \le k \sum_i \omega_i \Delta x_i < \eta .$$

> continued in proofs/imp.riemann-lebesgue.en.8.md
