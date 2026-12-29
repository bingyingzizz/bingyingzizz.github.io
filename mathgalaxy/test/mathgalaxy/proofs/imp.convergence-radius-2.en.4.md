# imp.convergence-radius-2 · implication · draft translation

When $0<R<+\infty$ and $t=R$, the limsup of the roots is $1$. Take $x_0=0$, and starting at $n=1$ set respectively $a_n=1$ and $a_n=1/[n(n+1)]$. The former has radius $1$. For the latter, take any $s>1$; the ratio of successive terms of $s^n/[n(n+1)]$ is $sn/(n+2)$, eventually greater than some fixed $q>1$. By `thm.bernoulli`, $q^k\ge1+k(q-1)$, so this sequence eventually exceeds $1$. Thus eventually $1/s<|a_n|^{1/n}\le1$; letting $s\downarrow1$ gives radius $1$ as well. At $x=1$, the former diverges, while the latter converges by telescoping using $1/[n(n+1)]=1/n-1/(n+1)$.

[Chinese original](./imp.convergence-radius-2.md)
