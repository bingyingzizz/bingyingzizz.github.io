# imp.int-ring · implication · draft translation

**No zero divisors.** Suppose $x = [a,b]$ and $y = [c,d]$ are both nonzero. By totality, each nonzero element is either $> 0$ or $< 0$. Moreover, $-x = [b,a]$, and direct calculation gives $(-x)(-y) = xy$ and $x\cdot(-y) = -(xy)$, so we may assume $x, y > 0$. Write $a = b + p$ and $c = d + q$, with $p, q \ge 1$. Then $ac + bd = (ad + bc) + pq$, and `prop.nat-order-arithmetic` gives $pq \ne 0$. By cancellation $ac + bd \ne ad + bc$, that is, $xy \ne 0$.

**Embedding.** The map $n \mapsto [n,0]$ is plainly injective, and $[m,0] + [n,0] = [m+n,0]$, $[m,0][n,0] = [mn,0]$, and $[m,0] \le [n,0] \iff m \le n$. $\blacksquare$

[Chinese original](./imp.int-ring.md)
