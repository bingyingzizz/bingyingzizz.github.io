# imp.stirling-with-remainder · implication · draft translation

**Determining the constant from the Wallis product.** Set $c_n=(2n)!/(4^n(n!)^2)$. By `thm.wallis-product` we have $nc_n^2\to1/\pi$.

**Recovering the factorial.** By the definition of $d_n$ and the exponential addition formula, $n!=\exp(d_n)\sqrt n\,(n/e)^n$, where $\exp(\frac12\log n)$ is positive and its square is $n$. Substitute this into the definition of $c_n$. By continuity of the exponential function in `prop.exp-real-range`,
$$nc_n^2=2\exp(2d_{2n}-4d_n)\longrightarrow 2\exp(-2C).$$
Comparing the limits gives $\exp(C)=\sqrt{2\pi}$. Taking $\theta_n=12n(d_n-C)\in(0,1)$ and substituting into the factorial expression gives the result.

**Conclusion.**

> continued in proofs/imp.stirling-with-remainder.en.5.md
