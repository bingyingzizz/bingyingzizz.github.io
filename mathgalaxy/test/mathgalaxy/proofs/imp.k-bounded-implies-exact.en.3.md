# imp.k-bounded-implies-exact · implication · draft translation

Now set $s_{1} = s$. Take $\delta_{k} = 2^{-k}$, and use `def.dependent-choice` recursively to choose for each cocycle $s_{k}$ an element $u_{k}$ satisfying $\|s_{k} - d u_{k}\| \le \delta_{k}$ and $\|u_{k}\| \le K(\|s_{k}\| + \delta_{k}) + \delta_{k}$. Then put $s_{k+1} = s_{k} - d u_{k}$, which is still a cocycle since the differential squares to zero. By $\|s_{k}\| \le \delta_{k-1}$ ($k \ge 2$), $\sum \|u_{k}\|$ converges by comparison with a geometric series. The norm of each finite tail sum is at most the sum of the norms of its terms, so the partial sums form a Cauchy sequence. Since $M^{n-1}$ is complete, $u = \sum u_{k}$ exists. The bounded differential $d$ is continuous a

> continued in proofs/imp.k-bounded-implies-exact.en.4.md
