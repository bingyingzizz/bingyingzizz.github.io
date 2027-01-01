# imp.integral-rational · implication · reviewed translation

**Step 4: Passing to the limit $\rho \to \infty$.** Since the real axis contains no poles, $R$ is continuous and integrable on any finite closed interval. At both tails $|R(x)|\le C/x^2$. For sufficiently large $T>0$, the primitive $-C/x$ shows that the integral of $C/x^2$ over $[T,+\infty)$ and over $(-\infty,-T]$ has value $C/T$ in both cases. By the comparison criterion for improper integrals, both tails converge absolutely. Hence the first term converges to the ordinary improper integral, the second vanishes, and the right-hand side does not change. This proves

$$\int_{-\infty}^{\infty} R(x)\,\mathrm{d}x = 2\pi i \sum_{\operatorname{Im} a_k > 0} \operatorname{Res}(R, a_k).$$

> continued in proofs/imp.integral-rational.en.5.md
