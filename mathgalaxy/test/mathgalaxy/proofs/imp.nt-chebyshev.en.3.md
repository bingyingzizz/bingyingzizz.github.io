# imp.nt-chebyshev · implication · draft translation

h $N \ge 4^{n}/(2n+1)$ and take logarithms:
$$\pi(2n) \ge \frac{n\log 4 - \log(2n+1)}{\log(2n)} = \frac{\log 4}{2}\cdot\frac{2n}{\log(2n)} - \frac{\log(2n+1)}{\log(2n)}.$$
For real $x\ge16$, take $n=\lfloor x/2\rfloor$ and $y=2n\ge16$. We have $\log(y+1)\le2\log y$, and the mean value theorem shows that $\log y/y$ decreases for $y\ge e$, so $\pi(x)\ge\pi(y)\ge(\log2-2\log16/16)y/\log y=(\log2)y/(2\log y)$. Also $x<y+2\le9y/8$, whence $\pi(x)>(4\log2/9)x/\log x>0.28x/\log x$.

> continued in proofs/imp.nt-chebyshev.en.4.md
