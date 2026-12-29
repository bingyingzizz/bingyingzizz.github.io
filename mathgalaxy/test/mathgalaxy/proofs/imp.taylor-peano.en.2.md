# imp.taylor-peano · implication · draft translation

Apply the product rule repeatedly to each monomial. After differentiating $(x-x_0)^j$ a total of $k$ times, the result is zero for $j<k$, still contains a positive power for $j>k$, and for $j=k$ it equals $k!$. Thus at $x_0$ only the term with $j=k$ contributes, giving $f^{(k)}(x_0)$. Hence $R^{(k)}(x_0)=0$ for $0\le k\le n$. The definition of the derivative first gives
$\lim_{x\to x_0}\frac{R^{(n-1)}(x)}{n!(x-x_0)}=\frac{R^{(n)}(x_0)}{n!}=0.$
For $n=1$ this is the desired result. Otherwise set $D(x)=(x-x_0)^n$, so $D^{(n-1)}(x)=n!(x-x_0)$. For $k=n-2,\ldots,0$, both $R^{(k)}$ and $D^{(k)}$ are differentiable and vanish at the center, so by differentiability they are continuous there and both tend to zero. Both are differen

> continued in proofs/imp.taylor-peano.en.3.md
