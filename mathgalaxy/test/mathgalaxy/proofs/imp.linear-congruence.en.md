# imp.linear-congruence · implication · draft translation

def.congruence + thm.bezout + prop.integer-divisibility-laws ⇒ prop.linear-congruence

First test integral linear combinations, then compare the difference of two solutions

The equation is equivalent to the existence of an integer $y$ such that $ax+ny=b$. By Bézout's theorem, the possible left-hand sides form exactly $d\mathbb Z$.

Suppose $x_0$ is a solution. Then $x$ is a solution if and only if $n/d\mid (a/d)(x-x_0)$. Dividing $ua+vn=d$ by $d$ and multiplying by $x-x_0$, we see that the preceding condition implies $n/d\mid x-x_0$. The converse follows immediately from multiplicative divisibility, and when $d=n$, the formula gives all integers.

[Chinese original](./imp.linear-congruence.md)
