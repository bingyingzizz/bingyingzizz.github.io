# imp.primes-one-mod-n · implication · reviewed translation

**Proof that $q\nmid P$.** Since $P\mid x$, we have $\Phi_n(x)\equiv\Phi_n(0)=1\pmod P$. If $q\mid P$, then $q\mid 1$, a contradiction. Hence $q\nmid n$ and $q\notin S$.

**Determining the order.** Since $q\nmid n$ and $q\mid\Phi_n(x)$, it follows from `prop.cyclotomic-reduction-roots` that the residue class of $x$ in $\mathbb F_q^\times$ has order exactly $n$.

By `thm.lagrange`, the integer $n$ divides $|\mathbb F_q^{\times}|=q-1$, so $q\equiv1\pmod n$. We have $q\notin S$ and the set $S$ was arbitrary. Thus there are infinitely many such primes. ∎

[Chinese original](./imp.primes-one-mod-n.md)
