# imp.integer-rational-countable · implication · draft translation

prop.at-most-countable-criteria + prop.finite-set-laws + def.int + def.rat ⇒ cor.integer-rational-countable

Number representative pairs and take the least number

By `prop.at-most-countable-criteria`, fix a bijection $c:\mathbb N\times\mathbb N\to\mathbb N$.

**Integers.** By the construction in `def.int`, each integer can be written as $a-b$ where $a,b\in\mathbb N$. For $z\in\mathbb Z$, consider all representations $z=a-b$. Among the corresponding pairs $(a,b)$, take the least value of the code $c(a,b)$ as the code for the integer. This code determines the pair and the pair determines $z$, giving an injection $u:\mathbb Z\to\mathbb N$.

> continued in proofs/imp.integer-rational-countable.en.2.md
