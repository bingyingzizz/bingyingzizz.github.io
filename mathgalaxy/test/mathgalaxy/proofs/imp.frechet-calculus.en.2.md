# imp.frechet-calculus · implication · draft translation

Write $A=Df(a)$, $k=f(a+h)-f(a)=Ah+r(h)$, where $r(h)=o(\|h\|)$. By the operator norm estimate, $\|k\|\le(\|A\|+1)\|h\|$ holds for sufficiently small $h$, so the function is continuous. For $v=0$, the directional difference quotient is identically zero. For a fixed $v\ne0$, substitute $h=tv$. Then $\|r(tv)/t\|=\|v\|\,\|r(tv)\|/\|tv\|\to0$, so $r(tv)/t\to0$, and the difference quotient tends to $Av$. This gives the Gâteaux derivative. Since its value in each direction is determined by the limit, the linear principal part is unique.

> continued in proofs/imp.frechet-calculus.en.3.md
