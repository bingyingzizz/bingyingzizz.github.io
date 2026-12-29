# imp.heine-limit-domain · implication · draft translation

def.sequence-limit + def.function-limit + lem.archimedean + def.countable-choice + def.metric-continuity ⇒ thm.heine-function-limit

Deduce one direction directly from the definition and use successively closer counterexamples for the converse

**Criterion for function limits.** Suppose the function limit is $L$ and $(x_n)$ takes values in $D\setminus\{x_0\}$ and tends to $x_0$. Given $\varepsilon>0$ choose $\delta$ in the function-limit definition. By the sequence-limit definition there exists $N$ such that $0<|x_n-x_0|<\delta$ whenever $n\ge N$, i.e. $x_n$ lies in the punctured neighborhood, so $|f(x_n)-L|<\varepsilon$. Hence $f(x_n)\to L$.

> continued in proofs/imp.heine-limit-domain.en.2.md
