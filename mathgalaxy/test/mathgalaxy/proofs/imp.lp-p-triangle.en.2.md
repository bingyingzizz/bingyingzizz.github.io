# imp.lp-p-triangle · implication · reviewed translation

Function addition and scalar multiplication preserve measurability. For nonnegative numbers $a,b$, if $a=0$ or $b=0$ (including both zero), then $(a+b)^p=a^p+b^p$. Now suppose $a,b>0$ and put $t=a/(a+b)\in(0,1)$. By monotonicity in the exponent for positive bases in `prop.real-power-laws`, $t^p\ge t$ and $(1-t)^p\ge 1-t$. Adding and multiplying by $(a+b)^p$ gives $(a+b)^p\le a^p+b^p$. Apply this estimate to the triangle inequality for complex modulus and integrate. Additivity and nonnegative scalar homogeneity of the nonnegative Lebesgue integral can be obtained as follows: first express the finite sum for `def.integral-simple` over a common measurable partition, then use `thm.simple-approximation` to take increasing sequences

> continued in proofs/imp.lp-p-triangle.en.3.md
