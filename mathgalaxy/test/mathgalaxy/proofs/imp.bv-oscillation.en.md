# imp.bv-oscillation · implication · draft translation

def.bounded-variation + thm.ftc-riemann-part2 + thm.p-series + prop.trig-derivatives + prop.trig-period ⇒ prop.bv-oscillation

Use an integral to bound the variation above, and for the converse take partition points at which the sine factor alternates between one and minus one

For $u(x)=x^a\sin(x^{-b})$, with $a,b>0$, at $x>0$ we have $|u^{\prime}(x)|\le ax^{a-1}+bx^{a-b-1}$. If $a>b$, the right-hand side is integrable over $(0,R]$. For each small subinterval with positive endpoints, use the fundamental theorem of calculus to bound the increment by this integral. If the first subinterval begins at zero, let a positive endpoint tend to zero, using continuity at zero and $u(0)=0$. Summing over the partition gives finite variation.

> continued in proofs/imp.bv-oscillation.en.2.md
