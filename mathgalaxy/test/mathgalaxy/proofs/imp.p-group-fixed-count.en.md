# imp.p-group-fixed-count · implication · reviewed translation

prop.action-partition + thm.orbit-stabilizer ⇒ lem.p-group-fixed-count

Count by orbit sizes modulo the prime

By the orbit partition, $|X|$ is the sum of the orbit sizes. The orbit–stabilizer theorem gives $|Px|\cdot |P_x|=|P|$, so each orbit size is a power of $p$. The orbits of size one correspond precisely to points fixed by the whole group. All other orbit sizes are divisible by $p$. Summing modulo $p$ gives the congruence.

Let a finite $p$-group $P$ act on a finite set $X$. Write $X^P=\{x\in X:\forall g\in P,\ gx=x\}$. Then
$$|X|\equiv |X^P|\pmod p.$$
In particular, if $p\nmid |X|$, some point is fixed by the entire group.

[Chinese original](./imp.p-group-fixed-count.md)
