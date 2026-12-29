# imp.banach-fixed-point · implication · reviewed translation

def.contraction + def.complete + thm.geometric-series ⇒ thm.banach-fixed-point

Contraction and completeness $\implies$ a unique fixed point with an error bound

**Step 1. The iterates are Cauchy.** Choose any $x_0$ and put $x_{k+1} := Tx_k$. By the contraction property,

$$d(x_{k+1}, x_{k+2}) \le q\, d(x_k, x_{k+1}) \le \cdots \le q^{k+1} d(x_0, x_1)$$

Thus for $m > k$ the triangle inequality and geometric series give

$$d(x_k, x_m) \le \sum_{j=k}^{m-1} d(x_j, x_{j+1}) \le \sum_{j=k}^{\infty} q^{j}\, d(x_0, x_1) = \frac{q^{k}}{1 - q}\, d(x_0, x_1)$$

The right side is independent of $m$ and $\to 0$ as $k \to \infty$ since $q < 1$. Thus $(x_k)$ is Cauchy.

> continued in proofs/imp.banach-fixed-point.en.2.md
