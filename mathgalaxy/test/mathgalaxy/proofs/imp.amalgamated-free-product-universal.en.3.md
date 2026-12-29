# imp.amalgamated-free-product-universal · implication · draft translation

By the universal property of the free product, $u,v$ extend uniquely to a homomorphism $w:A*B\to H$. Compatibility gives
$$w(i_A(f(c))\,i_B(g(c))^{-1})=u(f(c))\,v(g(c))^{-1}=1_H.$$
Thus $w$ takes the identity value on the entire relation set $S$. By the factorization criterion just cited, there exists a unique homomorphism $h$ such that $h\circ q=w$. Composing separately with $i_A,i_B$ gives the desired equalities.

If another homomorphism $h'$ satisfies these two equalities, then $h'\circ q$ also extends $u,v$, and hence must equal $w$. Thus $h'=h$. By `def.fibered-product`, this gives the pushout.

[Chinese original](./imp.amalgamated-free-product-universal.md)
