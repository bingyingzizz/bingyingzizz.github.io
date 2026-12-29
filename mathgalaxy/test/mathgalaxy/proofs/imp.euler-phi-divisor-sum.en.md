# imp.euler-phi-divisor-sum · implication · draft translation

def.euler-phi + def.gcd + thm.bezout + prop.integer-divisibility-laws ⇒ prop.euler-phi-divisor-sum

Divisor sum of Euler's totient function

Group the integers $1\le k\le n$ according to $g=\gcd(k,n)$. Fix a positive divisor $g\mid n$ and set $d=n/g$. If $k$ is in this group, write $k=gj$ ($1\le j\le d$). By Bézout's identity, some integral linear combination of $gj,gd$ equals $g$; dividing by $g>0$ gives an integral linear combination of $j,d$ equal to $1$, so $\gcd(j,d)=1$.

> continued in proofs/imp.euler-phi-divisor-sum.en.2.md
