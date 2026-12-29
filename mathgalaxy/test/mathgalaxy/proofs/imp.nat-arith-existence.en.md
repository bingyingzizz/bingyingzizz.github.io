# imp.nat-arith-existence · implication · draft translation

def.nat-arith + thm.induction + thm.product + ax.sep + prop.ordered-pair-equality ⇒ prop.nat-arith-existence

Constructing each row by recursion and the graphs of the binary operations by separation

By `thm.product`, the product $\omega\times\omega$ is a set. By closure under successors, every $u\in\omega$ satisfies $S(u)\in\omega$. By `ax.sep`, separate from the product the ordered pairs satisfying $v=S(u)$; these pairs $(u,v)$ form the graph of the successor function.

Fix $m\in\omega$. In the recursion theorem of `thm.induction` take $A=\omega$, initial value $m$, and step function $S$. This gives a unique row function $g_m$ satisfying $g_m(0)=m$ and $g_m(S(n))=S(g_m(n))$.

> continued in proofs/imp.nat-arith-existence.en.2.md
