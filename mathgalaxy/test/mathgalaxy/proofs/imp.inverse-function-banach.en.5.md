# imp.inverse-function-banach · implication · draft translation

**5. Prove surjectivity via the contraction mapping principle.** Take $y \in F = E$ with $\|y\| < r/2$, and set $T_{y}(x) := y + \Phi(x)$. We have $T_{y}(x) = x \iff f(x) = y$. For $x \in \overline{B}_{r}$, $\|T_{y}(x)\| \le \|y\| + \|\Phi(x) - \Phi(0)\| \le r/2 + r/2 = r$, so $T_{y}$ maps $\overline{B}_{r}$ to itself. By step 4 it is a contraction with constant $\frac12$, and the closed ball is complete in the Banach space, so `thm.banach-fixed-point` gives a unique $x \in \overline{B}_{r}$ satisfying $f(x) = y$. Furthermore $\|x\| = \|T_{y}(x)\| \le \|y\| + \frac12\|x\|$, i.e. $\|x\| \le 2\|y\| < r$, so $x$ lies in the open ball.
Set $W := B_{r/2}(0)$ and 

> continued in proofs/imp.inverse-function-banach.en.6.md
