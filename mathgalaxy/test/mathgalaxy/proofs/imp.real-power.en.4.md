# imp.real-power · implication · draft translation

By completeness of the reals, $a^{x} := \sup T$ exists and is positive since $T$ contains at least one positive element. If $x$ itself is rational, denote the corresponding rational power by $b$, an upper bound. Moreover $a^{x-1/n}=b/a^{1/n}$ by the rational exponent addition and reciprocal laws, and $0\le a^{1/n}-1\le(a-1)/n$ because factoring $a-1$ gives the root minus one times a geometric sum with $n$ terms, each at least one. Hence $0<b-b/a^{1/n}\le b(a-1)/n$. Given $\varepsilon>0$, by `cor.archimedean-epsilon` choose $n$ so that the right side is less than $\varepsilon$. Consequently no number less than $b$ is an upper bound, and the supremum is $b$.

> continued in proofs/imp.real-power.en.5.md
