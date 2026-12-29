# imp.p-adic-integer-ideals · implication · draft translation

By `lem.p-adic-value-group` and `prop.p-adic-integer-ball`, all nonzero elements of a nonzero ideal $I$ have nonnegative integer valuations. By well-ordering of the natural numbers, choose a nonzero element $a\in I$ of minimum valuation $m$. By multiplicativity in `thm.p-adic-completion`, $|p^m/a|_p=1$; hence $p^m/a\in\mathbb Z_p$, and multiplying by the chosen element gives $p^m\in I$. Conversely, minimality of the valuation gives $|y/p^m|_p\le1$ for every $y\in I$, including zero. Thus $I=p^m\mathbb Z_p$. The minimum valuation of a nonzero element of this ideal is exactly $m$, since $p^m$ attains it; hence the exponent is unique.

> continued in proofs/imp.p-adic-integer-ideals.en.3.md
