# imp.heine-limit-domain · implication · draft translation

Conversely suppose the function-limit condition fails for $L$. Negating the quantifiers, there exists a fixed $\varepsilon>0$ such that every $\delta>0$ admits $x\in D$ satisfying $0<|x-x_0|<\delta$ and $|f(x)-L|\ge\varepsilon$. For each positive integer $n$ take $\delta=1/n$ and choose such an $x_n$. This uses `def.countable-choice`. By `lem.archimedean`, $1/n\to0$, so $x_n\to x_0$ but $f(x_n)$ does not tend to $L$, contradicting the sequence condition.

**Criterion for continuity.** Suppose $x_0\in D$.

> continued in proofs/imp.heine-limit-domain.en.3.md
