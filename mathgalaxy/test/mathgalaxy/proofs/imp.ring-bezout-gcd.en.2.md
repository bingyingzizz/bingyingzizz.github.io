# imp.ring-bezout-gcd · implication · draft translation

In a Bézout domain every $(a,b)$ is principal. Conversely, if every pair of elements has the above representation, replace two generators of any finitely generated ideal by such a greatest common divisor, leaving the ideal unchanged. Repeat until only one generator remains. The empty generating set yields the zero ideal $(0)$.

By `prop.comaximal-unit`, $(a)$ and $(b)$ are comaximal if and only if there exist $u,v\in R$ such that $ua+vb=1$. Then every common divisor divides $1$, so $1$ is a greatest common divisor. Conversely, suppose $1$ is a greatest common divisor and $(a,b)=(d)$. Since $d$ is a common divisor, $d\mid 1$, so $(a)+(b)=(d)=R$, i.e. the two ideals are comaximal.

> continued in proofs/imp.ring-bezout-gcd.en.3.md
