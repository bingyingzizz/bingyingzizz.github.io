# imp.limit-arithmetic · implication · draft translation

The right side tends to zero, hence the limit of the reciprocal equals the reciprocal of the original limit. The product rule then gives limits of quotients.

**(iv) Order preservation.** Suppose $f(x) \le g(x)$ holds on a punctured neighborhood but $A > B$.

Take $\varepsilon = (A - B) / 2$. Then points in the domain sufficiently close to $x_0$ and distinct from $x_0$ satisfy $f(x) > A - \varepsilon = B + \varepsilon > g(x)$. Since $x_0$ is an accumulation point such points exist, contradicting $f \le g$.

Hence $A \le B$.

**(v) Absolute value.** This is immediate from $|\,|f(x)| - |A|\,| \le |f(x) - A|$ (a rearrangement of the triangle inequality).

> continued in proofs/imp.limit-arithmetic.en.5.md
