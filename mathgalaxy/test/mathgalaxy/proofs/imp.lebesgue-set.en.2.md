# imp.lebesgue-set · implication · draft translation

**② Take only countably many $c$.** Choose a **countable dense subset** of $\mathbb{C}$, denoted $D$ (for instance $\mathbb{Q} + i\mathbb{Q}$), and set

$$E = \bigcup_{c \in D} E_c$$

A countable union of null sets is null, so $m(E) = 0$.

**③ Verify outside $E$.** Let $x \notin E$. Given $\varepsilon > 0$, choose $c \in D$ so that $|f(x) - c| < \varepsilon$. Then

$$\frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - f(x)| dy \le \frac{1}{m(B(x, r))} \int_{B(x, r)} |f(y) - c| dy + |f(x) - c|$$

> continued in proofs/imp.lebesgue-set.en.3.md
