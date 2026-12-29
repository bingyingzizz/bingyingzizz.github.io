# imp.end-regular-left · implication · draft translation

def.module-hom + def.opposite-ring + def.ring + def.ring-hom ⇒ prop.end-regular-left

Evaluate at the identity and compose right multiplications

For each $a\in R$, distributivity gives $r_a(x+y)=r_a(x)+r_a(y)$ and associativity gives $r_a(bx)=(bx)a=b(xa)=br_a(x)$. Thus $r_a$ is a left module homomorphism.

Conversely, any left module endomorphism $f$ satisfies $f(x)=f(x\cdot 1)=xf(1)$, so $f=r_{f(1)}$. Since $r_a(1)=a$, right multiplication and evaluation at the identity are inverse maps.

> continued in proofs/imp.end-regular-left.en.2.md
