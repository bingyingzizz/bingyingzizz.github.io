# imp.wallis-product · implication · draft translation

**Product form.** By the definition of factorial, $c_n=\prod_{k=1}^n(2k-1)/(2k)$. Also $\prod_{k=1}^n (2k+1)/(2k-1)=2n+1$, so
$$\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}=\frac1{(2n+1)c_n^2}\longrightarrow\frac\pi2.$$
Conversely, the same identity and the arithmetic of limits give the stated factorial limit.

**Conclusion.**

For a positive integer $n$ set $c_n=(2n)!/(4^n(n!)^2)$. Then
$$\lim_{n\to\infty}nc_n^2=\frac{1}{\pi}.$$
Equivalently, the Wallis product satisfies
$$\lim_{n\to\infty}\prod_{k=1}^n\frac{(2k)^2}{(2k-1)(2k+1)}=\frac{\pi}{2}.$$

[Chinese original](./imp.wallis-product.md)
