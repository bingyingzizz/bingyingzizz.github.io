# imp.free-group-universal · implication · draft translation

**Functoriality and naturality.** The map $F(\operatorname{id}_S)$ agrees with the identity homomorphism on the generators. For $a:S\to T$ and $b:T\to R$, both $F(b\circ a)$ and $F(b)\circ F(a)$ send the generator corresponding to $s$ to the generator corresponding to $b(a(s))$. Uniqueness gives both functor laws.

For $h:F(T)\to G$ and $k:G\to H$, the definition of $F(a)$ gives
$$U(k\circ h\circ F(a))\circ\iota_S=U(k)\circ(U(h)\circ\iota_T)\circ a.$$
Thus the restriction bijection is compatible with precomposition at the source and postcomposition at the target. By the definition of an adjunction, $F\dashv U$.

[Chinese original](./imp.free-group-universal.md)
