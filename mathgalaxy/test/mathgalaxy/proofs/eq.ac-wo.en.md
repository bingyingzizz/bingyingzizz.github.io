# eq.ac-wo · equivalence · draft translation

ax.choice ⇔ thm.wellordering

Axiom of Choice $\iff$ well-ordering theorem

Axiom of choice ⇒ well-ordering theorem

**Select elements by a choice function.** Given a set $X$, use `ax.choice` to take a choice function on all its nonempty subsets, denoted $c$. Consider all well-ordered sets $(A,\prec)$ satisfying the following conditions: $A\subseteq X$, and for each $a\in A$, write $A_{<a}=\{x\in A:x\prec a\}$. Then

$$a=c(X\setminus A_{<a}).$$

These well-ordered sets form a set $\mathcal W$, since they can be separated out from $\mathcal P(X)\times\mathcal P(X\times X)$ using `ax.sep`. The empty well-order is included.

> continued in proofs/eq.ac-wo.en.2.md
