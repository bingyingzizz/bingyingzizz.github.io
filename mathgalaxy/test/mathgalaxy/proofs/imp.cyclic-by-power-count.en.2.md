# imp.cyclic-by-power-count · implication · draft translation

If there is an element of order $d$, say $x$, then by `prop.cyclic-model` the subgroup $\langle x\rangle$ already provides the distinct solutions $x^0,\ldots,x^{d-1}$, of which there are $d$. By hypothesis these are all the solutions, so every element of order $d$ lies in this cyclic subgroup. By `prop.order-of-power`, they are exactly the elements satisfying $\gcd(k,d)=1$, of the form $x^k$, where $1\le k\le d$. Thus $\psi(d)$ can only equal $0$ or $\varphi(d)$.

By `prop.euler-phi-divisor-sum`, $\sum_{d\mid n}\varphi(d)=n$. Since each term satisfies $\psi(d)\le\varphi(d)$ and the sums agree, we have $\psi(n)=\varphi(n)\ge1$. An element of order $n$ generates the whole group.

[Chinese original](./imp.cyclic-by-power-count.md)
