# imp.primorial-bound · implication · draft translation

thm.binomial + thm.fundamental-arithmetic + thm.induction + def.binomial-coefficient + prop.binomial-coefficient-laws ⇒ lem.primorial-bound

Induct using binomial coefficients with an odd upper index.

Replacing $x$ by $\lfloor x\rfloor$ leaves the left-hand side unchanged and does not increase the right-hand side. It is therefore enough to use strong induction on positive integers $x$. For $x=1,2$ the inequalities are $1<4$ and $2<16$, respectively.

If $x>2$ is even, then $x$ is not prime, so the induction hypothesis gives
$$\prod_{p\le x}p=\prod_{p\le x-1}p<4^{x-1}<4^x.$$

> continued in proofs/imp.primorial-bound.en.2.md
