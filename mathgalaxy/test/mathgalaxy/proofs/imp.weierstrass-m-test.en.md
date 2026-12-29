# imp.weierstrass-m-test · implication · draft translation

thm.cauchy-criterion-series + prop.uniform-cauchy-criterion + prop.complex-triangle + def.complex + def.absolute-uniform-convergence + thm.comparison-test + thm.triangle ⇒ prop.weierstrass-m-test

Bounding tails of a series of functions uniformly by the corresponding tails of a numerical series

Suppose $|f_n(x)| \le M_n$ and $\sum M_n$ converges. Write the partial sums as $S_N(x) := \sum_{n \le N} f_n(x)$.

For $N' > N$,

$$|S_{N'}(x) - S_N(x)| \le \sum_{n = N+1}^{N'} |f_n(x)| \le \sum_{n = N+1}^{N'} M_n$$

> continued in proofs/imp.weierstrass-m-test.en.2.md
