# imp.group-basic · implication · draft translation

def.group + def.group-power + thm.induction ⇒ prop.group-basic

Derive cancellation, inverse formulas, and integer power laws from associativity and inverses

If $e,e'$ are both identities, then $e=ee'=e'$. If $x,y$ are both inverses of $a$, then $x=x(ay)=(xa)y=y$.

**(i)** If $ab = ac$, multiply both sides on the left by $a^{-1}$: $a^{-1}(ab) = a^{-1}(ac)$. Associativity gives $b = c$. Right cancellation is symmetric.

**(ii)** $(ab)(b^{-1}a^{-1}) = a(bb^{-1})a^{-1} = aea^{-1} = aa^{-1} = e$. Similarly, $(b^{-1}a^{-1})(ab) = e$. Uniqueness of inverses gives $(ab)^{-1} = b^{-1}a^{-1}$.

That the inverse of $a^{-1}$ is $a$ follows from $a^{-1}a=aa^{-1}=e$ and uniqueness of inverses.

Similarly, $e^{-1} = e$.

> continued in proofs/imp.group-basic.en.2.md
