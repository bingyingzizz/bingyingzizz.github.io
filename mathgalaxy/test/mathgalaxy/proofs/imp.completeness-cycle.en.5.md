# imp.completeness-cycle · implication · draft translation

(6) implies (1). Take a nonempty set $S$ bounded above, use some element minus one as $a_0$ and any upper bound as $b_0$. If the midpoint is an upper bound, replace the right endpoint by it; otherwise replace the left endpoint. Thus $a_n$ is never an upper bound, and $b_n$ is always an upper bound. The intervals are nested and their lengths are $(b_0-a_0)2^{-n}\to0$. From step $n$ onward all endpoints lie in $[a_n,b_n]$ and differ by at most its length. By (6) the left endpoint sequence converges to some $s$, and $|b_n-s|\le b_n-a_n+|a_n-s|$ implies that the right endpoints also tend to $s$. Every $t\in S$ satisfies $t\le b_n$, and every upper bound $u$ satisfies $a_n<u$. Taking limits yields $t\le s\le u$, 

> continued in proofs/imp.completeness-cycle.en.6.md
