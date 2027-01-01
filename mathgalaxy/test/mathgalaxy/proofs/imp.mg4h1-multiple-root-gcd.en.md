# imp.mg4h1-multiple-root-gcd · implication · reviewed translation

prop.polynomial-bezout + thm.factor-theorem + thm.poly-ufd + def.formal-derivative ⇒ thm.multiple-root-gcd

Detect common roots, then use Bézout’s identity to return to the base field

In the splitting field $L$, for any root $a$ use the factor theorem to write $f=(X-a)h$. The formal derivative satisfies $(Xh)'=h+Xh'$, since each term $b_iX^i$ contributes the same coefficient $(i+1)b_i$ on both sides. Hence $f'=h+(X-a)h'$, so $f'(a)=h(a)$. By the factor theorem again, $f'(a)=0$ is equivalent to $(X-a)^2\mid f$.

If $f,f'$ are coprime in $F[X]$, Bézout’s identity for polynomials gives $u,v$ such that $uf+vf'=1$. In $L$, substitution of any common root would give $0=1$.

> continued in proofs/imp.mg4h1-multiple-root-gcd.en.2.md
