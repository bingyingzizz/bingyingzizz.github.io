# imp.nt-mobius-inversion · implication · draft translation

$$\sum_{d\mid n}\mu(d)\,g\!\left(\frac{n}{d}\right) = \sum_{d\mid n}\mu(d)\sum_{e \mid (n/d)} f(e) .$$

Rename $e$ as $m$. The divisibility condition is equivalent to $dm\mid n$, so reversing the order of finite summation gives

$$= \sum_{m \mid n} f(m)\sum_{d \mid (n/m)}\mu(d) .$$

By $\sum_{d\mid t}\mu(d) = [t = 1]$, the inner sum is nonzero only for $t = n/m = 1$, when it equals $1$; otherwise it is $0$. Hence the full sum equals $f(n)$.

> continued in proofs/imp.nt-mobius-inversion.en.3.md
