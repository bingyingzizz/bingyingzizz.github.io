# imp.dependent-choice-implies-countable-choice · implication · reviewed translation

On $E$, define $sRt$ if and only if $s\subseteq t$ and the length of $t$ is exactly one greater than that of $s$. Suppose $s$ has length $n$. Since $A_n$ is nonempty, there exists $a\in A_n$, so $s\cup\{(n,a)\}\in E$ is a successor of $s$. The condition of `def.dependent-choice` is therefore satisfied, yielding a sequence $(s_n)_{n\in\mathbb N}$ starting from the empty function and satisfying $s_nRs_{n+1}$.

By the induction principle in `thm.induction`, $s_n$ has length $n$. Hence $n$ belongs to the domain of $s_{n+1}$, and we may set $f(n)=s_{n+1}(n)$, with $f(n)\in A_n$. This $f$ is the desired function. ∎

[Chinese original](./imp.dependent-choice-implies-countable-choice.md)
