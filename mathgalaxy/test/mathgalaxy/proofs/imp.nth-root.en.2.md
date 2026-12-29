# imp.nth-root · implication · draft translation

Furthermore, $t_{0} := \min\{a,1\}/2$ satisfies $t_{0} > 0$ and $t_{0}^{n} \le t_{0} < a$, so $t_{0} \in S$, hence $b \ge t_{0} > 0$.

**Claim: $b^{n} = a$.** Suppose to the contrary $b^{n} \ne a$.

If $b^{n} < a$, choose $h=\frac12\min\{1,(a-b^n)/(b+1)^n\}>0$, so $h<1$ and $h(b+1)^n<a-b^n$. By the binomial theorem,

$$(b+h)^{n} = \sum_{k=0}^{n} \binom{n}{k} b^{n-k} h^{k} \le b^{n} + h \sum_{k=1}^{n} \binom{n}{k} b^{n-k} \le b^{n} + h(b+1)^{n} < a,$$

hence $b + h \in S$, contradicting $b = \sup S$.

If $b^{n} > a$, choose $h=\frac12\min\{b,(b^n-a)/(nb^{n-1})\}>0$, so $h<b$ and $nhb^{n-1}<b^n-a$. By Bernoulli's inequality ($x = -h/b \ge -1$),

> continued in proofs/imp.nth-root.en.3.md
