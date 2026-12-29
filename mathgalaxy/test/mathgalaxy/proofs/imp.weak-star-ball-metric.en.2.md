# imp.weak-star-ball-metric · implication · draft translation

Take a dense sequence $(x_n)_{n\ge1}$, allowing repetitions. On the ball define
$$d(f,g)=\sum_{n\ge1}2^{-n}\min\{1,|(f-g)(x_n)|\}.$$
The series is dominated by a geometric series. The truncation function $t\mapsto\min\{1,t\}$ is nondecreasing and subadditive on the nonnegative axis, so the triangle inequality holds. If the distance is zero, the two functionals agree on the dense set, and continuity makes them agree everywhere.
Fix $f$. Every partial sum of the distance is weak-star continuous in $g$, and the tail after the first $N$ terms is, for every $g$, bounded by $2^{-N}$. By the uniform limit theorem the distance function is weak-star continuous. Hence metric balls are weak-star open.
Conversely, given 

> continued in proofs/imp.weak-star-ball-metric.en.3.md
