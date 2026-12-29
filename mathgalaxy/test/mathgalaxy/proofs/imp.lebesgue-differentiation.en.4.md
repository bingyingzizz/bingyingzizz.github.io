# imp.lebesgue-differentiation · implication · draft translation

(The first term uses $|A_r(f-g)| \le A_r|f-g| \le H(f-g)$, which holds for **all** $r>0$. By ③, the second term satisfies $A_r g(x) \to g(x)$ ($r \to 0^{+}$) and therefore vanishes in the $\limsup$.) ⚠️ The expression must use $\limsup_{r\to0^{+}}$, **not** $\sup_{r>0}$: for large $r$, $A_r g(x)$ need not be close to $g(x)$, and the bound involving $\sup$ is false.

**⑤ Estimate the exceptional set.** Let

$$E_{\alpha} = \bigl\{x : \limsup_{r\to0^{+}} |A_{r}f(x) - f(x)| > \alpha\bigr\}$$

> continued in proofs/imp.lebesgue-differentiation.en.5.md
