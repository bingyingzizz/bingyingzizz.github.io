# imp.gauss-qr-quadratic-reciprocity · implication · draft translation

lem.gauss-qr + lem.euclid-prime-divisor + thm.int-division ⇒ thm.quadratic-reciprocity

Gauss’s lemma $\Longrightarrow$ quadratic reciprocity by counting lattice points in a rectangle

**1. Parity of the count.** Set $P=(p-1)/2$ and write $iq=p m_i+r_i$ ($1\le i\le P$, $0<r_i<p$). Gauss's lemma gives $(q/p)=(-1)^\mu$, where $\mu$ is the number of entries satisfying $r_i>p/2$. Replacing those entries by $p-r_i$ gives a permutation of $1,\ldots,P$, since $iq\equiv\pm jq\pmod p$ in this range implies $i=j$. Each replacement changes parity, and $p,q$ are odd, so $\sum i\equiv\sum r_i+\mu\equiv\sum i-\sum m_i+\mu\pmod2$, namely $\mu\equiv\sum m_i\pmod2$.

> continued in proofs/imp.gauss-qr-quadratic-reciprocity.en.2.md
