# imp.choice-implies-dc · implication · draft translation

ax.choice + ax.repl + thm.induction ⇒ prop.choice-implies-dc

Choose a successor for each point, then apply recursion on the natural numbers

Let $A,R,x_0$ be as in `def.dependent-choice`. For every $x\in A$, the successor set $S_x=\{y\in A:xRy\}$ is nonempty. By `ax.repl`, the successor sets form the family $\{S_x:x\in A\}$. By `ax.choice`, take a choice function on this family, denoted $c$. Put $F(x)=c(S_x)$; then $xRF(x)$. Even if different points have the same successor set, the same chosen successor is valid for both.

By the recursion part of `thm.induction`, the initial value $x_0$ and rule $x_{n+1}=F(x_n)$ define a sequence on all natural numbers. Thus every $n$ satisfies $x_n R x_{n+1}$. ∎

[Chinese original](./imp.choice-implies-dc.md)
