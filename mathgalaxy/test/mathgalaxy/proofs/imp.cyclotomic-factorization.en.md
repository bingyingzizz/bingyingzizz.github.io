# imp.cyclotomic-factorization · implication · draft translation

def.cyclotomic-polynomial + prop.roots-of-unity-cyclic + prop.cyclic-model + thm.division-algorithm ⇒ lem.cyclotomic-factorization

Group roots of unity by order and induct on n

By `prop.roots-of-unity-cyclic`, $x^n-1$ has in the field of complex numbers $n$ distinct roots, and among the primitive $n$th roots of unity there are $\varphi(n)$ elements. By the definition of the cyclotomic polynomial, each primitive root contributes one factor of degree one, so $\deg\Phi_n=\varphi(n)$.

By `prop.cyclic-model`, $\zeta^n=1$ if and only if $\zeta$ has finite order dividing $n$. Grouping the factors of degree one of $x^n-1$ by the order of the root gives $x^n-1=\prod_{d\mid n}\Phi_d(x)$.

> continued in proofs/imp.cyclotomic-factorization.en.2.md
