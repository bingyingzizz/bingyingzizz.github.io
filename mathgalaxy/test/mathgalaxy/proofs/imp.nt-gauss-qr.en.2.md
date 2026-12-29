# imp.nt-gauss-qr · implication · draft translation

Then $s_{1}, \cdots, s_{n}$ is a permutation of $1, \cdots, n$: indeed $s_{i} \le \frac{p-1}{2}$, and the values are pairwise distinct (if $s_{i} = s_{j}$, then $r_i\equiv\pm r_j\pmod p$, that is, $ia \equiv \pm ja$; cancelling nonzero $a$ in the field modulo $p$ gives $i \equiv \pm j$, while $1 \le i, j \le n$ forces $i = j$).

Multiplying both sides,

$$n!\, a^{n} = \prod_{i=1}^{n}(ia) \equiv \prod_{i=1}^{n} r_{i} \equiv (-1)^{\mu}\prod_{i=1}^{n} s_{i} = (-1)^{\mu}\, n! \pmod p .$$

Each of $1,\ldots,n$ is a nonzero field element, so their product $n!$ is nonzero, namely $p \nmid n!$, and cancellation gives $a^{n} \equiv (-1)^{\mu}$.

> continued in proofs/imp.nt-gauss-qr.en.3.md
