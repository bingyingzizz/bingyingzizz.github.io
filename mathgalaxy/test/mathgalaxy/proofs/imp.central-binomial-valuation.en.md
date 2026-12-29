# imp.central-binomial-valuation · implication · draft translation

prop.legendre-factorial + lem.valuation-laws + def.binomial-coefficient + prop.binomial-coefficient-laws ⇒ lem.central-binomial-valuation

Compare the prime exponents in the factorials in the numerator and denominator

By the definition of a binomial coefficient, the factorial quotient is strictly positive, and its being a natural number shows that $N$ is a positive integer. By the factorial formula, $N\cdot(n!)^2=(2n)!$. Take valuations on both sides using `lem.valuation-laws`, then substitute `prop.legendre-factorial` to obtain the stated sum. For real $u\ge0$ we have $2\lfloor u\rfloor\le\lfloor2u\rfloor<2\lfloor u\rfloor+2$. Taking $u=n/p^k$ shows that each summand is either $0$ or $1$.

> continued in proofs/imp.central-binomial-valuation.en.2.md
