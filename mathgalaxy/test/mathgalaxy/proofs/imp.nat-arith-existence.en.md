# imp.nat-arith-existence · implication · reviewed translation

def.nat-arith + thm.induction + thm.product + ax.sep + prop.ordered-pair-equality ⇒ prop.nat-arith-existence

First obtain each row by recursion, then separate out the graphs of the binary operations

By `thm.product`, $\omega\times\omega$ is a set. By closure under successor, every $u\in\omega$ has $S(u)\in\omega$. By `ax.sep`, separating from the product the ordered pairs satisfying $v=S(u)$, written $(u,v)$, gives the graph of the successor function.

Fix $m\in\omega$. In the recursion theorem of `thm.induction`, take $A=\omega$, initial value $m$ and step function $S$; this gives a unique row function $g_m$ with $g_m(0)=m$ and $g_m(S(n))=S(g_m(n))$.

> continued in proofs/imp.nat-arith-existence.en.2.md
