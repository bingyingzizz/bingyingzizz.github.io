# imp.dedekind-infinite · implication · draft translation

def.dedekind-infinite-set + def.finite-set + def.countable + prop.finite-set-laws + thm.induction ⇒ prop.dedekind-infinite

Iterate from a point outside the image, and conversely shift a sequence by one

**Assertion 1 implies assertion 2.** By definition of `def.dedekind-infinite-set`, let $f$ be a bijection from $X$ to a proper subset, and take a point $x_0\in X\setminus f(X)$. By the recursion part of `thm.induction` put $x_{n+1}=f(x_n)$. If $m<n$ and $x_m=x_n$, cancel using injectivity of $f$ a total of $m$ times to get $x_0=x_{n-m}\in f(X)$, a contradiction. Hence $n\mapsto x_n$ is injective. Only one point $x_0$ was chosen; all remaining terms are determined uniquely by $f$.

> continued in proofs/imp.dedekind-infinite.en.2.md
