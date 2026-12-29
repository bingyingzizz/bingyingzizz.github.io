# imp.binomial · implication · draft translation

def.power + thm.induction + prop.power-rules + prop.binomial-coefficient-laws ⇒ thm.binomial

Induction $\implies$ the binomial theorem

When $n = 0$, both sides equal $1$. Suppose the formula holds for $n$. By $ab=ba$, $a$ commutes with every nonnegative power of $b$, so

$$(a+b)^{n+1} = \left(\sum_{k=0}^{n} \binom{n}{k} a^{k}b^{n-k}\right)(a+b) = \sum_{k=0}^{n} \binom{n}{k} a^{k+1}b^{n-k} + \sum_{k=0}^{n} \binom{n}{k} a^{k}b^{n-k+1}.$$

In the first sum put $j = k+1$ to obtain $\sum_{j=1}^{n+1} \binom{n}{j-1} a^{j}b^{n+1-j}$; the second sum is $\sum_{j=0}^{n} \binom{n}{j} a^{j}b^{n+1-j}$.

> continued in proofs/imp.binomial.en.2.md
