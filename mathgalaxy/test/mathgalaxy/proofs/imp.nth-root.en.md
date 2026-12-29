# imp.nth-root · implication · draft translation

def.bound + prop.order-rules + prop.power-rules + prop.nonnegative-power-monotone + thm.binomial + thm.bernoulli ⇒ thm.nth-root

The least upper bound property and the binomial theorem $\implies$ existence of nth roots

By “Strict Monotonicity of Positive Integer Powers on Nonnegative Bases”, the root is unique if it exists. If $a=0$, the unique nonnegative root is $0$. Henceforth suppose $a>0$.

Let $S := \{ t \in K : t \ge 0,\ t^{n} \le a \}$.

$0 \in S$; also, when $t > \max\{1, a\}$, $t^{n} \ge t > a$, so $\max\{1,a\}$ is an upper bound.

By the supremum principle, $b := \sup S$ exists.

> continued in proofs/imp.nth-root.en.2.md
