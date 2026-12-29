# imp.zmodn-units · implication · draft translation

thm.bezout + def.zmodn + def.euler-phi + thm.int-division ⇒ prop.zmodn-units

Constructing inverses via Bézout's identity and counting them

Modulo $n$, $[a][u]=[1]$ is equivalent to the existence of an integer $v$ such that $au+nv=1$. By Bézout's identity, such $u,v$ exist if and only if $\gcd(a,n)=1$. By division with remainder, the integers from $0$ to $n-1$ represent the classes exactly once each, and this remains true after replacing $0$ by $n$. Thus the number of invertible classes is precisely $\varphi(n)$ by definition. When $n=1$, the sole class is the identity, so the conclusion still holds.

[Chinese original](./imp.zmodn-units.md)
