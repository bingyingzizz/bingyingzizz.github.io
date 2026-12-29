# imp.stirling-with-remainder · implication · draft translation

**Estimating consecutive differences.** Set $d_n=\log(n!)-(n+\tfrac12)\log n+n$ and $t=1/(2n+1)$. The product rule for logarithms gives
$$d_n-d_{n+1}=\frac{1}{2t}\log\frac{1+t}{1-t}-1.$$
On $[0,t]$ the derivative of $\log(1+x)-\log(1-x)$ is $2/(1-x^2)$. Expand it as the geometric series $2\sum_{k\ge0}x^{2k}$. Since $t<1$ we may integrate term by term. By the Newton–Leibniz formula,
$$\log\frac{1+t}{1-t}=2\sum_{k\ge0}\frac{t^{2k+1}}{2k+1}.$$
After substitution the constant terms cancel. Starting at $k=2$, replacing each denominator by three strictly increases each term, so
$$0<d_n-d_{n+1}=\sum_{k\ge1}\frac{t^{2k}}{2k+1}<\frac{t^2}{3(1-t^2)}=\frac1{12n}-\frac1{12(n+1)}.$$
Thus $d_n$ i

> continued in proofs/imp.stirling-with-remainder.en.3.md
