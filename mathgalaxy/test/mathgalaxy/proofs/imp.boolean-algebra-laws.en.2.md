# imp.boolean-algebra-laws · implication · draft translation

**3.** By distributivity,
$$(a\vee b)\wedge\bigl((\neg a)\wedge(\neg b)\bigr)=\bigl(a\wedge(\neg a)\wedge(\neg b)\bigr)\vee\bigl(b\wedge(\neg a)\wedge(\neg b)\bigr)=0.$$
By the first law,
$$(a\vee b)\vee\bigl((\neg a)\wedge(\neg b)\bigr)=\bigl(a\vee b\vee(\neg a)\bigr)\wedge\bigl(a\vee b\vee(\neg b)\bigr)=1.$$
so $(\neg a)\wedge(\neg b)$ is the complement of $a\vee b$, giving the first equation by uniqueness. Apply it to $\neg a,\neg b$ to get $\neg\bigl((\neg a)\vee(\neg b)\bigr)=a\wedge b$; take the complement of both sides for the second equation.

> continued in proofs/imp.boolean-algebra-laws.en.3.md
