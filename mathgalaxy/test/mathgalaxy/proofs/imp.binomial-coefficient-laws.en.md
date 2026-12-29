# imp.binomial-coefficient-laws · implication · draft translation

def.factorial + def.binomial-coefficient + thm.induction ⇒ prop.binomial-coefficient-laws

Common Denominators and Classification of Subsets

By $0!=1$, the two endpoint coefficients are $1$. If $1\le k<n$, taking a common denominator gives

$$\frac{(n-1)!}{(k-1)!(n-k)!}+\frac{(n-1)!}{k!(n-1-k)!}=\frac{(n-1)!(k+n-k)}{k!(n-k)!}=\binom nk.$$

Starting from $n=0$, the recurrence and endpoint conditions show by induction that all coefficients are natural numbers.

> continued in proofs/imp.binomial-coefficient-laws.en.2.md
