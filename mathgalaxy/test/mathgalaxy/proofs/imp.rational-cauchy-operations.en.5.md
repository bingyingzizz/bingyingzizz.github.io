# imp.rational-cauchy-operations · implication · draft translation

Suppose $x'\sim x$. Then eventually $|x_n-x'_n|<\delta/2$. Thus in the first case we eventually have $x'_n>\delta/2$, and in the second case we eventually have $x'_n<-\delta/2$. Hence $x'$ falls into the same case as $x$.

**Part 4.** When $m,n\ge N$, we have $|x_m|,|x_n|\ge\delta$, so
$$|z_m-z_n|=\frac{|x_n-x_m|}{|x_m|\,|x_n|}\le\frac{|x_m-x_n|}{\delta^2}.$$
The Cauchy condition for $x$ implies that $(z_n)$ is Cauchy. For $n\ge N$ we have $x_nz_n=1$, so the difference between $xz$ and the constant sequence $(1,1,1,\ldots)$ is zero from index $N$ onward and is therefore a null sequence. ∎

[Chinese original](./imp.rational-cauchy-operations.md)
