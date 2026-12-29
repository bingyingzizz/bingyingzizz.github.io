# imp.boolean-ring-algebra · implication · draft translation

**From algebra to ring.** Suppress $\wedge$ and write $ab=a\wedge b$, evaluating multiplication before $\vee$ and parenthesizing complements in products. Infimum is associative and commutative and satisfies $a^2=a$, with identity $1$. Addition is evidently commutative, $a+0=a$ and $a+a=0$, so every element is its own additive inverse. By the De Morgan laws of `prop.boolean-algebra-laws`,
$$\neg(a+b)=\bigl((\neg a)\vee b\bigr)\wedge\bigl(a\vee(\neg b)\bigr)=ab\vee(\neg a)(\neg b).$$
therefore
$$\begin{aligned}(a+b)+c&=(a+b)(\neg c)\vee\bigl(\neg(a+b)\bigr)c\\&=a(\neg b)(\neg c)\vee(\neg a)b(\neg c)\vee(\neg a)(\neg b)c\vee abc.\end{aligned}$$
The right side is symmetric in $a,b,c$, giving

> continued in proofs/imp.boolean-ring-algebra.en.4.md
