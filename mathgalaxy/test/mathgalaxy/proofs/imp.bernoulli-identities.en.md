# imp.bernoulli-identities · implication · draft translation

def.bernoulli-number + def.formal-power-series + thm.binomial + def.binomial-coefficient + def.factorial ⇒ prop.bernoulli-identities

Generating function of Bernoulli numbers and polynomial identities

Multiply $F(t)$ by $(E(t)-1)/t$. The constant term is one, and when $n\ge1$ the coefficient of $t^n$ is $\sum_{k=0}^n\binom{n+1}kB_k/(n+1)!=0$. Thus the generating-function identity holds.

Termwise comparison by the binomial theorem gives $E(ut)E(vt)=E((u+v)t)$. Hence $E(-t)E(t)=1$, and substitution gives $F(-t)=F(t)+t$. Comparing odd-degree terms yields the stated values.

> continued in proofs/imp.bernoulli-identities.en.2.md
