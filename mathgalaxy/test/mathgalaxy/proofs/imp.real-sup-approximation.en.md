# imp.real-sup-approximation · implication · draft translation

def.bound + thm.real-ordered-field ⇒ prop.real-sup-approximation

Checking that no smaller real number is an upper bound

If $u$ is the least upper bound, $u-\varepsilon<u$ is not an upper bound, so some $s\in S$ does not satisfy $s\le u-\varepsilon$. By totality of the order, $u-\varepsilon<s$.

Conversely, take any upper bound of $S$, denoted $v$. If $v<u$, let $\varepsilon=u-v>0$; there is $s\in S$ satisfying $s>u-\varepsilon=v$, contradicting that $v$ is an upper bound. Thus by totality, $u\le v$. Consequently $u$ is the least upper bound.

> continued in proofs/imp.real-sup-approximation.en.2.md
