# imp.choice-implies-countable-choice · implication · draft translation

ax.choice + ax.repl ⇒ prop.choice-implies-countable-choice

Choose a choice function on the range of the sequence of sets

Let $(A_n)_{n\in\mathbb N}$ be a sequence of nonempty sets. By `ax.repl`, $F=\{A_n:n\in\mathbb N\}$ is a set, each of whose elements is nonempty. By `ax.choice`, take a choice function on $F$, denoted $c$, and put $f(n)=c(A_n)$. Then each $n$ satisfies $f(n)\in A_n$. If $A_m=A_n$, the same element is chosen at both positions; this does not affect the conclusion. ∎

[Chinese original](./imp.choice-implies-countable-choice.md)
