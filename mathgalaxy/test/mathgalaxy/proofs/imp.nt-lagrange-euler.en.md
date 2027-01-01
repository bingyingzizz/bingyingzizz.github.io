# imp.nt-lagrange-euler · implication · draft translation

prop.finite-group-power-order + prop.zmodn-units + def.congruence + def.zmodn ⇒ thm.euler-theorem

Euler’s theorem: the finite-group power identity for the unit group

By `prop.zmodn-units`, the group of units $G=(\mathbb Z/n\mathbb Z)^{\times}$ has order $\varphi(n)$, and $[a]\in G$. For modulus $1$ the group is trivial.

By `prop.finite-group-power-order`, $[a]^{|G|}=1$. Returning to congruence notation,
$$a^{\varphi(n)}\equiv1\pmod n.$$

Apply the general finite-group power identity to the group of units modulo n, and translate back to congruences.

[Chinese original](./imp.nt-lagrange-euler.md)
