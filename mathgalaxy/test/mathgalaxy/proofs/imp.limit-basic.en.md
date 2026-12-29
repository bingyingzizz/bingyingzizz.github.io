# imp.limit-basic · implication · draft translation

def.sequence-limit + thm.triangle + prop.order-rules ⇒ prop.limit-basic

Choose suitable errors and compare tail terms

**(i)** Suppose $x_n \to x$, $x_n \to x'$ and $x \ne x'$. Without loss assume $x < x'$.

Take $\varepsilon = (x' - x)/2 > 0$. For sufficiently large $n$ both $|x_n - x| < \varepsilon$ and $|x_n - x'| < \varepsilon$ hold, so the triangle inequality gives

$$x' - x \le |x' - x_n| + |x_n - x| < 2\varepsilon = x' - x,$$

a contradiction.

**(ii)** Take $\varepsilon = 1$; some $N$ exists such that $|x_n - x| < 1$ whenever $n \ge N$, hence $|x_n| \le |x| + 1$. Put $M := \max\{|x_1|, \ldots, |x_{N-1}|, |x| + 1\}$.

> continued in proofs/imp.limit-basic.en.2.md
